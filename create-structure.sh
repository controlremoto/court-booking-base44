#!/usr/bin/env bash
set -e

# Create directories
mkdir -p entities
mkdir -p src/api
mkdir -p src/components/booking
mkdir -p src/components/home
mkdir -p src/components/layout
mkdir -p src/components/profile
mkdir -p src/components/ui
mkdir -p src/hooks
mkdir -p src/lib
mkdir -p src/pages
mkdir -p src/utils

# Create files list (one per line)
cat > /tmp/filelist.txt <<'EOF'
entities/Booking
entities/Court
src/api/apiClient.js
src/components/booking/DaySelector.jsx
src/components/booking/SlotGrid.jsx
src/components/home/HeroSection.jsx
src/components/home/SportCard.jsx
src/components/layout/AppLayout.jsx
src/components/layout/Footer.jsx
src/components/layout/Header.jsx
src/components/profile/BookingHistory.jsx
src/components/profile/RecentResults.jsx
src/components/profile/UserCard.jsx
src/components/ui/accordion.jsx
src/components/ui/alert-dialog.jsx
src/components/ui/alert.jsx
src/components/ui/aspect-ratio.jsx
src/components/ui/avatar.jsx
src/components/ui/badge.jsx
src/components/ui/breadcrumb.jsx
src/components/ui/button.jsx
src/components/ui/calendar.jsx
src/components/ui/card.jsx
src/components/ui/carousel.jsx
src/components/ui/chart.jsx
src/components/ui/checkbox.jsx
src/components/ui/collapsible.jsx
src/components/ui/command.jsx
src/components/ui/context-menu.jsx
src/components/ui/dialog.jsx
src/components/ui/drawer.jsx
src/components/ui/dropdown-menu.jsx
src/components/ui/form.jsx
src/components/ui/hover-card.jsx
src/components/ui/input-otp.jsx
src/components/ui/input.jsx
src/components/ui/label.jsx
src/components/ui/menubar.jsx
src/components/ui/navigation-menu.jsx
src/components/ui/pagination.jsx
src/components/ui/popover.jsx
src/components/ui/progress.jsx
src/components/ui/radio-group.jsx
src/components/ui/resizable.jsx
src/components/ui/scroll-area.jsx
src/components/ui/select.jsx
src/components/ui/separator.jsx
src/components/ui/sheet.jsx
src/components/ui/sidebar.jsx
src/components/ui/skeleton.jsx
src/components/ui/slider.jsx
src/components/ui/sonner.jsx
src/components/ui/switch.jsx
src/components/ui/table.jsx
src/components/ui/tabs.jsx
src/components/ui/textarea.jsx
src/components/ui/toast.jsx
src/components/ui/toaster.jsx
src/components/ui/toggle-group.jsx
src/components/ui/toggle.jsx
src/components/ui/tooltip.jsx
src/components/ui/use-toast.jsx
src/components/AuthLayout.jsx
src/components/GoogleIcon.jsx
src/components/ProtectedRoute.jsx
src/components/ScrollToTop.jsx
src/components/UserNotRegisteredError.jsx
src/hooks/use-mobile.jsx
src/lib/app-params.js
src/lib/AuthContext.jsx
src/lib/PageNotFound.jsx
src/lib/query-client.js
src/lib/slotUtils.js
src/lib/utils.js
src/pages/BookCourt.jsx
src/pages/Confirmation.jsx
src/pages/CourtList.jsx
src/pages/ForgotPassword.jsx
src/pages/Home.jsx
src/pages/Login.jsx
src/pages/Payment.jsx
src/pages/Profile.jsx
src/pages/Register.jsx
src/pages/ResetPassword.jsx
src/utils/index.ts
src/App.jsx
src/index.css
src/main.jsx
.gitignore
components.json
eslint.config.js
index.html
jsconfig.json
package.json
postcss.config.js
README.md
tailwind.config.js
vite.config.js
EOF

# Create each file (and ensure parent dirs exist)
while IFS= read -r f; do
  dir=$(dirname "$f")
  [ "$dir" = "." ] || mkdir -p "$dir"
  # create file only if it doesn't exist
  if [ ! -e "$f" ]; then
    touch "$f"
    # add a simple header for .jsx/.js/.ts files
    case "$f" in
      *.jsx|*.js|*.ts)
        echo "// Created: $f" > "$f"
        ;;
      *.css)
        echo "/* Created: $f */" > "$f"
        ;;
      README.md)
        echo "# Project" > "$f"
        ;;
      index.html)
        echo "<!-- Created: $f -->" > "$f"
        ;;
      *)
        # leave other files empty
        ;;
    esac
  fi
done < /tmp/filelist.txt

rm /tmp/filelist.txt

echo "Folder structure and files created."
