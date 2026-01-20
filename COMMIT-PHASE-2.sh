#!/bin/bash
# Commit all Phase 2 tickets (#4, #15, #16, #17, #19, #5, #7)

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
echo "[1/7] Committing Ticket #4 - Dashboard Home Screen..."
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
echo "[2/7] Committing Ticket #15 - Site Management UI..."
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
echo "[3/7] Committing Ticket #16 - Content Management - Manual Post Creation..."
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
echo "[4/7] Committing Ticket #17 - Content Management - AI Post Generation..."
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

# Ticket #19
echo "[5/7] Committing Ticket #19 - Insights Viewer..."
git add -A
git commit -m "feat: Complete ticket #19 - Insights Viewer

- Implement insights list with search and filtering
- Create insight detail view with evidence
- Build action approval/rejection interface
- Add priority and status badge components
- Implement notes management
- Create useInsights hooks for data management
- Comprehensive translations
- Loading and error states
- Test cases for badge components

Closes #19" || echo "  (No changes for ticket #19)"

# Ticket #5
echo "[6/7] Committing Ticket #5 - Report Detail Viewer..."
git add -A
git commit -m "feat: Complete ticket #5 - Report Detail Viewer

- Implement report detail page with metadata
- Create summary metrics with trend indicators
- Build interactive trend visualizations using Recharts
- Add AI insights display section
- Implement export functionality (PDF/Markdown)
- Create useReports hooks for data management
- Update API client to handle blob responses
- Comprehensive translations
- Loading and error states
- Test cases for trend chart

Closes #5" || echo "  (No changes for ticket #5)"

# Ticket #7
echo "[7/7] Committing Ticket #7 - Project Settings UI..."
git add -A
git commit -m "feat: Complete ticket #7 - Project Settings UI

- Implement settings page with tabbed interface
- Create domain configuration form
- Build schedule settings form (frequency, timezone)
- Add email preferences form
- Create language preferences form
- Implement useTenant hooks for data management
- Comprehensive translations
- Form validation and error handling
- Test cases for domain settings form

Closes #7" || echo "  (No changes for ticket #7)"

echo ""
echo "=========================================="
echo "All Phase 2 commits completed!"
echo "=========================================="
echo ""
echo "To push to remote, run:"
echo "  git push origin main"
echo ""
echo "To close all Phase 2 tickets in GitLab, run:"
echo "  cd ../docs/scripts && python3 close-phase2-tickets.py"
echo ""
