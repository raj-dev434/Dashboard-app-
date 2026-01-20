#!/bin/bash

# GitLab Helper Script for WestWP APP Service
# Provides utilities for managing issues, labels, and milestones

set -e

GITLAB_TOKEN=$(cat ~/.gitlab | tr -d '\n')
GROUP_ID="smackcoders%2Fwestwp"
PROJECT_ID="smackcoders%2Fwestwp%2Fapp"
GROUP_API_BASE="https://gitlab.com/api/v4/groups/${GROUP_ID}"
PROJECT_API_BASE="https://gitlab.com/api/v4/projects/${PROJECT_ID}"

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

show_help() {
    cat << EOF
GitLab Helper for WestWP APP Service

Usage: $0 <command> [options]

Commands:
  create-issue <title> [labels] [milestone] [description]
    Create a new issue in the app project
    
  list-issues [state]
    List issues (state: opened|closed|all, default: opened)
    
  list-labels
    List all available labels in the group
    
  list-milestones
    List all milestones in the group
    
  assign-issue <issue_id> <username>
    Assign an issue to a user (use @fenzik for yourself)
    
  close-issue <issue_id>
    Close an issue
    
  add-label <issue_id> <label>
    Add a label to an issue
    
  remove-label <issue_id> <label>
    Remove a label from an issue

Examples:
  $0 create-issue "Set up Next.js project" "priority::high,type::feature,module::ui" "Phase 1: Foundation"
  $0 list-issues opened
  $0 assign-issue 123 @fenzik
  $0 add-label 123 "status::in-progress"

EOF
}

create_issue() {
    local title=$1
    local labels=$2
    local milestone=$3
    local description=${4:-""}
    
    echo -e "${BLUE}Creating issue: ${title}${NC}"
    
    data="{\"title\": \"${title}\""
    
    if [ -n "$labels" ]; then
        data="${data}, \"labels\": \"${labels}\""
    fi
    
    if [ -n "$milestone" ]; then
        data="${data}, \"milestone_id\": \"${milestone}\""
    fi
    
    if [ -n "$description" ]; then
        # Escape JSON special characters
        description=$(echo "$description" | sed 's/"/\\"/g' | sed ':a;N;$!ba;s/\n/\\n/g')
        data="${data}, \"description\": \"${description}\""
    fi
    
    data="${data}}"
    
    response=$(curl -s --request POST \
        --header "PRIVATE-TOKEN: ${GITLAB_TOKEN}" \
        --header "Content-Type: application/json" \
        --data "$data" \
        "${PROJECT_API_BASE}/issues")
    
    issue_id=$(echo "$response" | python3 -c "import sys, json; print(json.load(sys.stdin)['iid'])" 2>/dev/null || echo "?")
    issue_url=$(echo "$response" | python3 -c "import sys, json; print(json.load(sys.stdin)['web_url'])" 2>/dev/null || echo "")
    
    if [ -n "$issue_url" ]; then
        echo -e "${GREEN}✓ Issue created: #${issue_id}${NC}"
        echo "  URL: ${issue_url}"
    else
        echo -e "${YELLOW}⚠ Failed to create issue${NC}"
        echo "$response" | head -5
    fi
}

list_issues() {
    local state=${1:-opened}
    
    echo -e "${BLUE}Listing ${state} issues...${NC}"
    
    response=$(curl -s --header "PRIVATE-TOKEN: ${GITLAB_TOKEN}" \
        "${PROJECT_API_BASE}/issues?state=${state}&per_page=50")
    
    echo "$response" | python3 -c "
import sys, json
issues = json.load(sys.stdin)
if isinstance(issues, list):
    for issue in issues:
        labels = ', '.join([l['name'] for l in issue.get('labels', [])])
        milestone = issue.get('milestone', {}).get('title', 'None')
        print(f\"#{issue['iid']:4} | {issue['title'][:50]:50} | {labels[:30]:30} | {milestone}\")
else:
    print('No issues found')
" 2>/dev/null || echo "$response" | head -20
}

list_labels() {
    echo -e "${BLUE}Listing labels...${NC}"
    
    response=$(curl -s --header "PRIVATE-TOKEN: ${GITLAB_TOKEN}" \
        "${GROUP_API_BASE}/labels?per_page=100")
    
    echo "$response" | python3 -c "
import sys, json
labels = json.load(sys.stdin)
if isinstance(labels, list):
    for label in labels:
        print(f\"{label['name']:30} | {label['color']:7} | {label.get('description', '')}\")
else:
    print('No labels found')
" 2>/dev/null || echo "$response" | head -20
}

list_milestones() {
    echo -e "${BLUE}Listing milestones...${NC}"
    
    response=$(curl -s --header "PRIVATE-TOKEN: ${GITLAB_TOKEN}" \
        "${GROUP_API_BASE}/milestones?per_page=100")
    
    echo "$response" | python3 -c "
import sys, json
milestones = json.load(sys.stdin)
if isinstance(milestones, list):
    for ms in milestones:
        due_date = ms.get('due_date', 'No due date')
        print(f\"{ms['title']:40} | {due_date}\")
else:
    print('No milestones found')
" 2>/dev/null || echo "$response" | head -20
}

assign_issue() {
    local issue_id=$1
    local username=$2
    
    echo -e "${BLUE}Assigning issue #${issue_id} to ${username}...${NC}"
    
    # Get user ID from username
    user_id=$(curl -s --header "PRIVATE-TOKEN: ${GITLAB_TOKEN}" \
        "https://gitlab.com/api/v4/users?username=${username#@}" | \
        python3 -c "import sys, json; users = json.load(sys.stdin); print(users[0]['id'] if users else '')" 2>/dev/null)
    
    if [ -z "$user_id" ]; then
        echo -e "${YELLOW}⚠ User not found${NC}"
        return 1
    fi
    
    response=$(curl -s -w "\n%{http_code}" --request PUT \
        --header "PRIVATE-TOKEN: ${GITLAB_TOKEN}" \
        --header "Content-Type: application/json" \
        --data "{\"assignee_ids\": [${user_id}]}" \
        "${PROJECT_API_BASE}/issues/${issue_id}")
    
    http_code=$(echo "$response" | tail -n1)
    
    if [ "$http_code" = "200" ]; then
        echo -e "${GREEN}✓ Issue assigned${NC}"
    else
        echo -e "${YELLOW}⚠ Failed (HTTP ${http_code})${NC}"
    fi
}

add_label() {
    local issue_id=$1
    local label=$2
    
    echo -e "${BLUE}Adding label '${label}' to issue #${issue_id}...${NC}"
    
    # Get current labels
    current_labels=$(curl -s --header "PRIVATE-TOKEN: ${GITLAB_TOKEN}" \
        "${PROJECT_API_BASE}/issues/${issue_id}" | \
        python3 -c "import sys, json; print(','.join([l['name'] for l in json.load(sys.stdin).get('labels', [])]))" 2>/dev/null)
    
    # Add new label
    new_labels="${current_labels},${label}"
    
    response=$(curl -s -w "\n%{http_code}" --request PUT \
        --header "PRIVATE-TOKEN: ${GITLAB_TOKEN}" \
        --header "Content-Type: application/json" \
        --data "{\"labels\": \"${new_labels}\"}" \
        "${PROJECT_API_BASE}/issues/${issue_id}")
    
    http_code=$(echo "$response" | tail -n1)
    
    if [ "$http_code" = "200" ]; then
        echo -e "${GREEN}✓ Label added${NC}"
    else
        echo -e "${YELLOW}⚠ Failed (HTTP ${http_code})${NC}"
    fi
}

# Main command dispatcher
case "$1" in
    create-issue)
        create_issue "$2" "$3" "$4" "$5"
        ;;
    list-issues)
        list_issues "$2"
        ;;
    list-labels)
        list_labels
        ;;
    list-milestones)
        list_milestones
        ;;
    assign-issue)
        assign_issue "$2" "$3"
        ;;
    add-label)
        add_label "$2" "$3"
        ;;
    *)
        show_help
        exit 1
        ;;
esac
