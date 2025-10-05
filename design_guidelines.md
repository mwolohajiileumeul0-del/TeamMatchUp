# MateUp Design Guidelines

## Design Approach
**Reference-Based**: Drawing inspiration from Korean startup aesthetics (Toss, Karrot) + productivity tools (Notion, Linear) to create a clean, friendly, and trustworthy platform that resonates with Korean Gen Z university students.

**Core Principles**:
- Clean and approachable professionalism
- Mobile-first Korean UX patterns
- Trust-building through clarity
- Youthful energy without sacrificing credibility

## Color Palette

**Light Mode**:
- Primary Brand: 245 82% 55% (vibrant coral-orange for energy and approachability)
- Primary Hover: 245 85% 48%
- Secondary: 220 13% 25% (deep slate for professionalism)
- Background: 0 0% 100% (clean white)
- Surface: 220 15% 98% (subtle gray for cards)
- Border: 220 13% 91%
- Text Primary: 220 13% 18%
- Text Secondary: 220 9% 46%

**Dark Mode**:
- Primary Brand: 245 75% 60%
- Background: 220 13% 10%
- Surface: 220 13% 14%
- Border: 220 13% 20%
- Text Primary: 0 0% 95%
- Text Secondary: 220 10% 65%

## Typography

**Font Families**:
- Primary: 'Pretendard', -apple-system, sans-serif (Korean web standard)
- Fallback: system-ui, sans-serif

**Scale**:
- Hero Heading: text-5xl md:text-6xl font-bold (48-60px)
- Section Heading: text-3xl md:text-4xl font-bold (30-36px)
- Subsection: text-2xl font-semibold (24px)
- Body Large: text-lg (18px)
- Body: text-base (16px)
- Small: text-sm (14px)
- Caption: text-xs (12px)

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Component padding: p-6 to p-8
- Section spacing: py-16 md:py-24
- Element gaps: gap-4 to gap-8

**Container Strategy**:
- Max-width: max-w-6xl mx-auto px-6
- Forms: max-w-2xl mx-auto
- Admin dashboard: max-w-7xl

## Component Library

### Hero Section
- **No hero image** - focus on immediate value and form access
- Clean gradient background (subtle primary color fade)
- Centered layout with bold headline + subheadline
- Immediate CTA: "팀원 모집하기" button prominently displayed
- Trust indicators: "3,000+ 대학생이 함께하고 있어요" with subtle badge

### Benefits Section (왜 MateUp?)
- 3-column grid (lg:grid-cols-3 md:grid-cols-2)
- Icon + Heading + Description cards
- Icons: Use Heroicons (outline style) at size-12 in primary color
- Cards: Subtle hover lift (hover:translate-y-[-4px] transition-transform)
- Copy tone: Casual, relatable, addressing pain points
  - "공모전 팀원 구하기 힘드시죠?"
  - "검증된 팀원과 함께하세요"
  - "프로젝트 후 평가로 신뢰도 UP"

### Form Components
**Shared Form Styling**:
- Background: White cards (bg-white dark:bg-gray-900) with shadow-lg
- Inputs: border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-primary
- Labels: text-sm font-medium mb-2 text-gray-700
- Required indicators: Asterisk in primary color
- Field groups: Space-y-6 organization
- Dynamic field additions: "+ 추가" buttons in secondary style

**Team Recruitment Form** (Top):
- Headline: "팀원을 모집하고 있나요?"
- Two-column layout on desktop for efficiency
- Field order: Personal info → Project info → Requirements
- Submit button: Full-width, primary, bold: "팀원 모집 등록하기"

**Team Application Form** (Bottom):
- Headline: "함께할 팀을 찾고 있나요?"
- Mirrored structure for consistency
- Submit button: "지원서 제출하기"

### Admin Dashboard
- **Authentication**: Simple centered card with MateUp logo
- **Layout**: Sidebar navigation (fixed) + main content area
- **Data Tables**: 
  - Striped rows for readability
  - Sticky headers
  - Responsive cards on mobile
  - Filter/search bar at top
  - Real-time indicator: Green dot + "실시간 업데이트"
- **Tabs**: "팀원 모집 신청" | "팀 지원 신청"
- **Color coding**: Subtle badges for submission timestamps

### Navigation
- Sticky header: bg-white/90 backdrop-blur
- Logo (left): "MateUp" in bold primary
- Nav links (center): 팀원 모집 | 팀 찾기 | 소개
- CTA button (right): "시작하기" in primary

### Footer
- Three-column layout: About | Contact | Social
- Newsletter signup: Simple inline form
- Copyright: "© 2024 MateUp. 대학생을 위한 팀 매칭 서비스"
- Links: Privacy Policy, Terms of Service

## Interaction Patterns

**Form Validation**:
- Real-time validation on blur
- Error messages in red-500 below fields
- Success checkmarks in green-500
- Submission loading state: Button shows spinner + "제출 중..."

**Feedback**:
- Toast notifications (top-right) for form submissions
- Success: Green with checkmark
- Error: Red with warning icon
- Auto-dismiss after 3 seconds

**Micro-interactions** (minimal):
- Button hover: Slight scale (hover:scale-105)
- Card hover: Subtle shadow increase
- Input focus: Border color transition
- No scroll animations or heavy effects

## Responsive Behavior

**Breakpoints**:
- Mobile: < 768px (single column forms, stacked cards)
- Tablet: 768px - 1024px (two-column forms)
- Desktop: > 1024px (optimal multi-column layouts)

**Mobile Optimizations**:
- Larger touch targets (min-h-12 for buttons)
- Full-width CTAs
- Collapsed admin sidebar (hamburger menu)
- Stack all grids to single column

## Korean UX Patterns

- Use "존댓말" in formal contexts (forms, admin)
- "반말" acceptable in benefits/marketing copy
- Clear hierarchy with bold section markers
- Phone number format: 010-XXXX-XXXX with input masking
- Student ID format helpers: "학번 (예: 20210001)"

---

**Design Philosophy**: Professional enough for university collaboration, friendly enough for Gen Z comfort. Every element builds trust while maintaining approachable energy.