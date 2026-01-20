#!/bin/bash
# Commit and push all Phase 2 ticket work

set -e

cd "$(dirname "$0")"

echo "=========================================="
echo "Committing Phase 2 Tickets"
echo "=========================================="
echo ""

# Check if we're in a git repository
if ! git rev-parse --git-dir > /dev/null 2>&1; then
    echo "Error: Not in a git repository"
    exit 1
fi

# Check for uncommitted changes
if [ -z "$(git status --porcelain)" ]; then
    echo "No changes to commit"
    exit 0
fi

echo "Staging all changes..."
git add -A

echo ""
echo "Creating commits for each ticket..."
echo ""

# Ticket #4
echo "[1/4] Committing Ticket #4 - Dashboard Home Screen..."
git commit -m "feat: Complete ticket #4 - Dashboard Home Screen

- Implement KPI cards with real-time metrics
- Add recent reports widget with status indicators
- Create quick actions component for common tasks
- Build activity feed with real-time updates
- Integrate Recharts for traffic visualization
- Add React Query for data fetching and caching
- Create useDashboard hook for data management
- Add comprehensive translations
- Implement loading and error states
- Create test cases for components
- Responsive design for all screen sizes

Closes #4" || echo "  (No changes for ticket #4)"

# Ticket #15
echo "[2/4] Committing Ticket #15 - Site Management UI..."
git add -A
git commit -m "feat: Complete ticket #15 - Site Management UI

- Implement site list view with search and filtering
- Create site detail page with health display
- Build connection wizard for new sites
- Add health status display component
- Implement site settings form
- Create useSites hooks for data management
- Add UI components (Progress, Select)
- Comprehensive translations
- Loading and error states
- Test cases for components and hooks

Closes #15" || echo "  (No changes for ticket #15)"

# Ticket #16
echo "[3/4] Committing Ticket #16 - Content Management - Manual Post Creation..."
git add -A
git commit -m "feat: Complete ticket #16 - Content Management - Manual Post Creation

- Implement Tiptap rich text editor with full toolbar
- Create comprehensive post form with validation
- Add SEO fields component with keywords management
- Build content preview component (SEO + post preview)
- Implement scheduling UI with datetime picker
- Create usePosts hooks for data management
- Add UI components (Textarea, Switch)
- Comprehensive translations
- Form validation with Zod
- Test cases for SEO fields

Closes #16" || echo "  (No changes for ticket #16)"

# Ticket #17
echo "[4/4] Committing Ticket #17 - Content Management - AI Post Generation..."
git add -A
git commit -m "feat: Complete ticket #17 - Content Management - AI Post Generation

- Implement AI generation form with topic, goal, tone selection
- Add advanced options (headings, FAQs, citations, word count)
- Create credit system display component
- Build generation status polling with progress bar
- Create useAIPost hooks for generation management
- Add automatic redirect on completion
- Comprehensive translations
- Form validation with Zod
- Test cases for AI form

Closes #17" || echo "  (No changes for ticket #17)"

echo ""
echo "=========================================="
echo "All commits completed!"
echo "=========================================="
echo ""
echo "To push to remote, run:"
echo "  git push origin main"
echo ""
echo "To close tickets in GitLab, run:"
echo "  cd ../docs/scripts && python3 close-tickets-with-commits.py"
