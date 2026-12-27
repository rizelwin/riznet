![Riz.Net Logo](https://riznetofficial.com//assets/logo.webp)

> **Built by Rizelwinhaner** 

---

## Project Structure
```
.pnpm/
app/
│   ├── (main)/
│   │   ├── [slug]/
│   │   │   ├── ArticleClient.tsx
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── account/
│   │   │   ├── addresses/
│   │   │   │   ├── AddressesClient.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── api/
│   │   │   │   ├── ApiClient.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── appearance/
│   │   │   │   ├── AppearanceClient.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── billing/
│   │   │   │   ├── BillingClient.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── notifications/
│   │   │   │   ├── NotificationsClient.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── privacy/
│   │   │   │   ├── page.tsx
│   │   │   │   └── PrivacyClient.tsx
│   │   │   ├── profile/
│   │   │   │   ├── page.tsx
│   │   │   │   └── ProfileClient.tsx
│   │   │   ├── security/
│   │   │   │   ├── page.tsx
│   │   │   │   └── SecurityClient.tsx
│   │   │   ├── sessions/
│   │   │   │   ├── page.tsx
│   │   │   │   └── SessionsClient.tsx
│   │   │   ├── settings/
│   │   │   │   ├── page.tsx
│   │   │   │   └── SettingsClient.tsx
│   │   │   ├── team/
│   │   │   │   ├── page.tsx
│   │   │   │   └── TeamClient.tsx
│   │   │   ├── AccountClient.tsx
│   │   │   └── page.tsx
│   │   ├── affiliate/
│   │   │   └── page.tsx
│   │   ├── artikel/
│   │   │   ├── page/
│   │   │   │   ├── [pageNumber]/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── author/
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── billing/
│   │   │   ├── invoices/
│   │   │   │   └── page.tsx
│   │   │   ├── payment-method/
│   │   │   │   └── page.tsx
│   │   │   ├── subscription/
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── blog/
│   │   │   └── page.tsx
│   │   ├── careers/
│   │   │   ├── CareersClient.tsx
│   │   │   └── page.tsx
│   │   ├── cart/
│   │   │   ├── CartClient.tsx
│   │   │   └── page.tsx
│   │   ├── checkout/
│   │   │   ├── address/
│   │   │   │   └── page.tsx
│   │   │   ├── payment/
│   │   │   │   └── page.tsx
│   │   │   ├── review/
│   │   │   │   └── page.tsx
│   │   │   ├── success/
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── community/
│   │   │   ├── CommunityClient.tsx
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   ├── metadata.tsx
│   │   │   └── page.tsx
│   │   ├── demo/
│   │   │   ├── ecommerce-pro/
│   │   │   │   └── page.tsx
│   │   │   ├── personal-site/
│   │   │   │   └── page.tsx
│   │   │   ├── saas-platform/
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── docs/
│   │   │   ├── api/
│   │   │   │   ├── auth/
│   │   │   │   │   ├── AuthClient.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── endpoints/
│   │   │   │   │   ├── EndpointsClient.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── ApiClient.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── booking/
│   │   │   │   ├── BookingClient.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── quick-start/
│   │   │   │   ├── page.tsx
│   │   │   │   └── QuickStartClient.tsx
│   │   │   ├── services/
│   │   │   │   ├── data-recovery/
│   │   │   │   │   ├── DataRecoveryClient.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── laptop/
│   │   │   │   │   ├── LaptopClient.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── smartphone/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   └── SmartphoneClient.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── ServicesClient.tsx
│   │   │   ├── support/
│   │   │   │   ├── page.tsx
│   │   │   │   └── SupportClient.tsx
│   │   │   ├── troubleshooting/
│   │   │   │   ├── page.tsx
│   │   │   │   └── TroubleshootingClient.tsx
│   │   │   ├── warranty/
│   │   │   │   ├── page.tsx
│   │   │   │   └── WarrantyClient.tsx
│   │   │   ├── DocsClient.tsx
│   │   │   └── page.tsx
│   │   ├── downloads/
│   │   │   ├── _data/
│   │   │   │   └── software.ts
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── faq/
│   │   │   ├── FAQClient.tsx
│   │   │   └── page.tsx
│   │   ├── features/
│   │   │   └── page.tsx
│   │   ├── follow/
│   │   │   ├── FollowContent.tsx
│   │   │   └── page.tsx
│   │   ├── garansi/
│   │   │   └── page.tsx
│   │   ├── help/
│   │   │   └── page.tsx
│   │   ├── id/
│   │   │   └── page.tsx
│   │   ├── integration/
│   │   │   └── page.tsx
│   │   ├── jasa-website-murah-cepat-amanah/
│   │   │   ├── JasaWebsiteClient.tsx
│   │   │   └── page.tsx
│   │   ├── marketing/
│   │   │   └── page.tsx
│   │   ├── not-found/
│   │   │   └── page.tsx
│   │   ├── offline/
│   │   │   └── page.tsx
│   │   ├── orders/
│   │   │   ├── [id]/
│   │   │   │   ├── fetch-orders.ts
│   │   │   │   ├── order-detail-client.tsx
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── portfolio/
│   │   │   ├── page.tsx
│   │   │   └── PortfolioClient.tsx
│   │   ├── press/
│   │   │   ├── page.tsx
│   │   │   └── press-client.tsx
│   │   ├── pricing/
│   │   │   └── page.tsx
│   │   ├── reviews/
│   │   │   ├── page.tsx
│   │   │   └── ReviewsClient.tsx
│   │   ├── rizelwinhaner/
│   │   │   ├── page.tsx
│   │   │   └── RizelwinhanerClient.tsx
│   │   ├── search/
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── services/
│   │   │   └── page.tsx
│   │   ├── shop/
│   │   │   ├── category/
│   │   │   │   └── [slug]/
│   │   │   │       ├── page.tsx
│   │   │   │       └── shop-category-client.tsx
│   │   │   ├── product/
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx
│   │   │   ├── search/
│   │   │   │   └── page.tsx
│   │   │   ├── wishlist/
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── status/
│   │   │   ├── page.tsx
│   │   │   └── status-client.tsx
│   │   ├── subscribe/
│   │   │   ├── page.tsx
│   │   │   └── SubscribeContent.tsx
│   │   ├── support/
│   │   │   └── page.tsx
│   │   ├── testimoni/
│   │   │   ├── page.tsx
│   │   │   └── testimonials-client.tsx
│   │   ├── testimonials-world/
│   │   │   └── page.tsx
│   │   ├── tracking/
│   │   │   ├── page.tsx
│   │   │   └── TrackingClient.tsx
│   │   ├── troubleshooting/
│   │   │   ├── page.tsx
│   │   │   └── TroubleshootingClient.tsx
│   │   ├── tutorials/
│   │   │   ├── _data/
│   │   │   │   └── tutorials-data.ts
│   │   │   ├── [slug]/
│   │   │   │   ├── loading.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   └── TutorialClient.tsx
│   │   │   ├── loading.tsx
│   │   │   ├── page.tsx
│   │   │   └── TutorialsClient.tsx
│   │   ├── update-news/
│   │   │   └── page.tsx
│   │   ├── why-choose-riznet/
│   │   │   ├── page.tsx
│   │   │   └── WhyChooseRizNetClient.tsx
│   │   ├── world-news/
│   │   │   ├── _data/
│   │   │   │   ├── africa-news-data.ts
│   │   │   │   ├── americas-news-data.ts
│   │   │   │   ├── asia-news-data.ts
│   │   │   │   ├── europe-news-data.ts
│   │   │   │   ├── indonesia-news-data.ts
│   │   │   │   ├── middle-east-news-data.ts
│   │   │   │   ├── news-data.ts
│   │   │   │   └── oceania-news-data.ts
│   │   │   ├── page.tsx
│   │   │   └── WorldNewsClient.tsx
│   │   ├── HomeClient.tsx
│   │   ├── layout.tsx
│   │   ├── loading.tsx
│   │   └── page.tsx
│   ├── auth/
│   │   ├── _components/
│   │   │   ├── AuthContainer.tsx
│   │   │   ├── AuthFooter.tsx
│   │   │   ├── AuthForm.tsx
│   │   │   ├── AuthTabs.tsx
│   │   │   ├── AuthToggle.tsx
│   │   │   ├── CountryCodeSelector.tsx
│   │   │   ├── LoginForm.tsx
│   │   │   ├── LoginMethodTabs.tsx
│   │   │   ├── PasswordInput.tsx
│   │   │   ├── PasswordStrength.tsx
│   │   │   ├── PhoneMockup.tsx
│   │   │   ├── PhoneNumberInput.tsx
│   │   │   ├── QRCodeLogin.tsx
│   │   │   ├── SendCodeButton.tsx
│   │   │   ├── SignupForm.tsx
│   │   │   ├── SignupMethodTabs.tsx
│   │   │   ├── SignupModal.tsx
│   │   │   ├── SocialAuth.tsx
│   │   │   ├── TermsCheckbox.tsx
│   │   │   └── VerificationCodeInput.tsx
│   │   ├── callback/
│   │   │   └── route.ts
│   │   ├── components/
│   │   │   ├── user-menu.module.css
│   │   │   └── UserMenu.tsx
│   │   ├── forgot-password/
│   │   │   ├── ForgotPasswordClient.tsx
│   │   │   └── page.tsx
│   │   ├── verify/
│   │   │   ├── page.tsx
│   │   │   └── VerifyClient.tsx
│   │   ├── verify-email/
│   │   │   ├── page.tsx
│   │   │   └── VerifyEmailClient.tsx
│   │   ├── auth.css
│   │   ├── AuthClientWrapper.tsx
│   │   ├── AuthDeepLinkWrapper.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── dashboard/
│   │   ├── _components/
│   │   │   ├── cards/
│   │   │   │   ├── EmptyState.tsx
│   │   │   │   └── GlassCard.tsx
│   │   │   ├── charts/
│   │   │   │   ├── EngagementChart.tsx
│   │   │   │   └── RevenueChart.tsx
│   │   │   ├── forms/
│   │   │   ├── layout/
│   │   │   │   ├── Breadcrumb.tsx
│   │   │   │   ├── DashboardLayout.tsx
│   │   │   │   ├── DashboardNavbar.tsx
│   │   │   │   ├── PageHeader.tsx
│   │   │   │   └── Sidebar.tsx
│   │   │   ├── modals/
│   │   │   ├── stats/
│   │   │   │   ├── StatBox.tsx
│   │   │   │   └── StatsCards.tsx
│   │   │   ├── tables/
│   │   │   │   ├── ActiveServices.tsx
│   │   │   │   ├── DataTable.tsx
│   │   │   │   └── RecentReviews.tsx
│   │   │   ├── ui/
│   │   │   │   └── StatusBadge.tsx
│   │   │   └── widgets/
│   │   │       ├── ActivityFeed.tsx
│   │   │       ├── QuickActions.tsx
│   │   │       └── SystemStatus.tsx
│   │   ├── admin/
│   │   │   ├── _actions/
│   │   │   │   └── feedback.ts
│   │   │   ├── activity/
│   │   │   │   ├── ActivityLogClient.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── analytics/
│   │   │   │   ├── AnalyticsClient.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── announcements/
│   │   │   │   ├── AnnouncementsClient.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── careers/
│   │   │   │   ├── CareersAdminClient.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── comments/
│   │   │   │   ├── CommentsClient.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── database/
│   │   │   │   ├── DatabaseClient.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── feedback/
│   │   │   │   ├── FeedbackClient.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── maintenance/
│   │   │   │   ├── MaintenanceClient.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── notifications/
│   │   │   │   ├── NotificationsClient.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── orders/
│   │   │   │   ├── OrdersClient.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── promos/
│   │   │   │   ├── page.tsx
│   │   │   │   └── PromosClient.tsx
│   │   │   ├── revenue/
│   │   │   │   ├── page.tsx
│   │   │   │   └── RevenueClient.tsx
│   │   │   ├── reviews/
│   │   │   │   ├── page.tsx
│   │   │   │   └── ReviewsClient.tsx
│   │   │   ├── services/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── services-modal.css
│   │   │   │   └── ServicesClient.tsx
│   │   │   ├── settings/
│   │   │   │   ├── _components/
│   │   │   │   │   ├── admin/
│   │   │   │   │   │   ├── AlertConfigurations.tsx
│   │   │   │   │   │   ├── ApiKeysManagement.tsx
│   │   │   │   │   │   ├── AuditLogs.tsx
│   │   │   │   │   │   ├── BackupRecovery.tsx
│   │   │   │   │   │   ├── BillingManagement.tsx
│   │   │   │   │   │   ├── BrandingSettings.tsx
│   │   │   │   │   │   ├── ComplianceReports.tsx
│   │   │   │   │   │   ├── ConnectedApps.tsx
│   │   │   │   │   │   ├── DataRetention.tsx
│   │   │   │   │   │   ├── DomainManagement.tsx
│   │   │   │   │   │   ├── EmailTemplates.tsx
│   │   │   │   │   │   ├── FeatureFlags.tsx
│   │   │   │   │   │   ├── InvoiceHistory.tsx
│   │   │   │   │   │   ├── IPWhitelist.tsx
│   │   │   │   │   │   ├── MaintenanceMode.tsx
│   │   │   │   │   │   ├── PerformanceMonitoring.tsx
│   │   │   │   │   │   ├── RolePermissions.tsx
│   │   │   │   │   │   ├── SSOConfiguration.tsx
│   │   │   │   │   │   ├── SystemConfig.tsx
│   │   │   │   │   │   ├── TeamManagement.tsx
│   │   │   │   │   │   ├── UsageAnalytics.tsx
│   │   │   │   │   │   ├── WebhookManagement.tsx
│   │   │   │   │   │   └── WorkspaceSettings.tsx
│   │   │   │   │   ├── AlertsSettings.tsx
│   │   │   │   │   ├── ApiKeysSettings.tsx
│   │   │   │   │   ├── AppearanceSettings.tsx
│   │   │   │   │   ├── AuditLogsSettings.tsx
│   │   │   │   │   ├── BillingSettings.tsx
│   │   │   │   │   ├── IntegrationsSettings.tsx
│   │   │   │   │   ├── NotificationSettings.tsx
│   │   │   │   │   ├── PrivacySettings.tsx
│   │   │   │   │   ├── ProfileSettings.tsx
│   │   │   │   │   ├── SecuritySettings.tsx
│   │   │   │   │   ├── SessionsSettings.tsx
│   │   │   │   │   ├── TeamSettings.tsx
│   │   │   │   │   └── WorkspaceSettings.tsx
│   │   │   │   ├── _hooks/
│   │   │   │   │   └── useSettings.ts
│   │   │   │   ├── _lib/
│   │   │   │   │   └── api.ts
│   │   │   │   ├── _types/
│   │   │   │   │   └── settings.ts
│   │   │   │   ├── AdminSettingsClient.tsx
│   │   │   │   ├── AdminSettingsPageClient.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── subscriptions/
│   │   │   │   ├── page.tsx
│   │   │   │   └── SubscriptionsClient.tsx
│   │   │   ├── users/
│   │   │   │   ├── page.tsx
│   │   │   │   └── UsersClient.tsx
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── billing/
│   │   │   ├── BillingClient.tsx
│   │   │   └── page.tsx
│   │   ├── notifications/
│   │   │   └── permissions/
│   │   │       └── page.tsx
│   │   ├── orders/
│   │   │   ├── OrdersClient.tsx
│   │   │   └── page.tsx
│   │   ├── subscriptions/
│   │   │   ├── page.tsx
│   │   │   └── SubscriptionsClient.tsx
│   │   ├── tracking/
│   │   │   ├── page.tsx
│   │   │   └── TrackingClient.tsx
│   │   ├── workspace/
│   │   │   ├── _components/
│   │   │   │   ├── alerts/
│   │   │   │   │   └── AlertConfigurations.tsx
│   │   │   │   ├── audit/
│   │   │   │   │   └── AuditLogs.tsx
│   │   │   │   ├── billing/
│   │   │   │   │   └── BillingSubscription.tsx
│   │   │   │   ├── integrations/
│   │   │   │   │   └── ConnectedApps.tsx
│   │   │   │   ├── organization/
│   │   │   │   │   └── OrganizationProfile.tsx
│   │   │   │   ├── security/
│   │   │   │   │   ├── SessionManagement.tsx
│   │   │   │   │   └── WorkspacePreferences.tsx
│   │   │   │   ├── shared/
│   │   │   │   └── team/
│   │   │   │       └── TeamManagement.tsx
│   │   │   ├── _hooks/
│   │   │   ├── _lib/
│   │   │   │   └── api.ts
│   │   │   ├── _types/
│   │   │   │   └── workspace.ts
│   │   │   └── page.tsx
│   │   ├── dashboard.css
│   │   ├── DashboardClient.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── legal/
│   │   ├── accessibility/
│   │   │   └── page.tsx
│   │   ├── affiliate-disclosure/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   ├── ContactClient.tsx
│   │   │   └── page.tsx
│   │   ├── cookie/
│   │   │   └── page.tsx
│   │   ├── copyright/
│   │   │   ├── components/
│   │   │   │   ├── article-section.tsx
│   │   │   │   ├── legal-seal.tsx
│   │   │   │   └── signature-block.tsx
│   │   │   ├── content/
│   │   │   │   ├── articles.tsx
│   │   │   │   └── treaties.tsx
│   │   │   └── page.tsx
│   │   ├── disclaimer/
│   │   │   └── page.tsx
│   │   ├── dmca/
│   │   │   └── page.tsx
│   │   ├── editorial-policy/
│   │   │   └── page.tsx
│   │   ├── privacy/
│   │   │   └── page.tsx
│   │   ├── refund-policy/
│   │   │   └── page.tsx
│   │   ├── security/
│   │   │   └── page.tsx
│   │   ├── terms/
│   │   │   └── page.tsx
│   │   ├── footer.tsx
│   │   ├── layout.tsx
│   │   ├── legal.css
│   │   ├── navbar.tsx
│   │   └── page.tsx
│   ├── login/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── signup/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── sitemap/
│   │   ├── page.tsx
│   │   └── SitemapClient.tsx
│   ├── styles/
│   │   ├── animations.css
│   │   ├── base.css
│   │   ├── dark.css
│   │   └── responsive.css
│   ├── ClientPermissionsWrapper.tsx
│   ├── globals.css
│   └── layout.tsx
assets/
│   └── pricing/
│       ├── icons/
│       │   └── .gitkeep
│       ├── illustrations/
│       │   └── .gitkeep
│       └── logos/
│           └── .gitkeep
backups/
components/
│   ├── account/
│   │   ├── AccountHeader.tsx
│   │   ├── AccountLayout.tsx
│   │   └── AccountSidebar.tsx
│   ├── ads/
│   │   ├── AdUnit.tsx
│   │   └── SmartButton.tsx
│   ├── author/
│   │   ├── AuthorBio.tsx
│   │   └── FollowButton.tsx
│   ├── billing/
│   │   ├── BillingHistory.tsx
│   │   ├── CancelSubscription.tsx
│   │   ├── CurrentPlan.tsx
│   │   ├── InvoiceTable.tsx
│   │   ├── PaymentMethod.tsx
│   │   ├── PlanCard.tsx
│   │   └── UpgradeModal.tsx
│   ├── cart/
│   │   ├── CartItem.tsx
│   │   ├── CartSummary.tsx
│   │   ├── CouponInput.tsx
│   │   └── ShippingEstimate.tsx
│   ├── checkout/
│   │   ├── AddressForm.tsx
│   │   ├── CheckoutForm.tsx
│   │   ├── OrderSummary.tsx
│   │   └── PaymentMethod.tsx
│   ├── comment-section/
│   │   ├── hooks/
│   │   │   ├── useCommentActions.ts
│   │   │   ├── useComments.ts
│   │   │   ├── useToast.ts
│   │   │   └── useUser.ts
│   │   ├── comment-section-dynamic.tsx
│   │   ├── comment-section-wrapper.tsx
│   │   ├── comment-section.tsx
│   │   ├── CommentCard.tsx
│   │   ├── CommentForm.tsx
│   │   ├── CommentList.tsx
│   │   ├── constants.ts
│   │   ├── index.tsx
│   │   ├── ReplyForm.tsx
│   │   ├── SortButtons.tsx
│   │   ├── Toast.tsx
│   │   ├── ToastContainer.tsx
│   │   ├── types.ts
│   │   └── utils.ts
│   ├── common/
│   │   ├── Badge.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Footer.tsx
│   │   ├── Loading.tsx
│   │   ├── Modal.tsx
│   │   ├── Navbar.tsx
│   │   └── Table.tsx
│   ├── dashboard/
│   │   ├── admin/
│   │   │   ├── AnalyticsChart.tsx
│   │   │   ├── NotificationPanel.tsx
│   │   │   ├── RevenueReport.tsx
│   │   │   ├── SystemHealth.tsx
│   │   │   └── UserTable.tsx
│   │   ├── billing/
│   │   │   ├── BillingHistory.tsx
│   │   │   ├── InvoiceList.tsx
│   │   │   ├── PaymentMethodCard.tsx
│   │   │   └── TaxInfo.tsx
│   │   ├── layout/
│   │   │   ├── Breadcrumb.tsx
│   │   │   ├── DashboardLayout.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── TopNav.tsx
│   │   ├── orders/
│   │   │   ├── InvoiceDownload.tsx
│   │   │   ├── OrderDetails.tsx
│   │   │   ├── OrderTable.tsx
│   │   │   └── PaymentStatus.tsx
│   │   ├── overview/
│   │   │   ├── ActivityFeed.tsx
│   │   │   ├── RecentOrders.tsx
│   │   │   ├── RevenueChart.tsx
│   │   │   └── StatsCards.tsx
│   │   └── subscriptions/
│   │       ├── SubscriptionCard.tsx
│   │       ├── SubscriptionList.tsx
│   │       ├── SubscriptionStatus.tsx
│   │       └── UpgradeModal.tsx
│   ├── demo/
│   │   └── DemoNav.tsx
│   ├── feedback/
│   │   ├── feedback.css
│   │   └── PageFeedback.tsx
│   ├── marketing/
│   │   └── CTASection.tsx
│   ├── notifications/
│   │   └── NotificationBell.tsx
│   ├── pricing/
│   │   ├── BillingToggle.tsx
│   │   ├── FeatureComparison.tsx
│   │   ├── PopularBadge.tsx
│   │   ├── PricingCard.tsx
│   │   ├── PricingCTA.tsx
│   │   ├── PricingFAQ.tsx
│   │   ├── PricingFooter.tsx
│   │   ├── PricingGrid.tsx
│   │   └── PricingHero.tsx
│   ├── review-section/
│   │   └── useReviewActions.ts
│   ├── schema/
│   │   ├── BusinessSchema.tsx
│   │   ├── FAQPageSchema.tsx
│   │   ├── GlobalSchema.tsx
│   │   ├── LocalSchema.tsx
│   │   ├── RizelwinhanerProfileSchema.tsx
│   │   └── SchemaGate.tsx
│   ├── shop/
│   │   ├── ProductCard.tsx
│   │   ├── ProductDetailModal.tsx
│   │   ├── ProductFilter.tsx
│   │   ├── ProductGallery.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── ProductReview.tsx
│   │   └── ProductSearch.tsx
│   ├── ui/
│   │   ├── accordion.module.css
│   │   ├── accordion.tsx
│   │   ├── alert-dialog.tsx
│   │   ├── alert.module.css
│   │   ├── alert.tsx
│   │   ├── aspect-ratio.module.css
│   │   ├── aspect-ratio.tsx
│   │   ├── avatar.module.css
│   │   ├── avatar.tsx
│   │   ├── badge.module.css
│   │   ├── badge.tsx
│   │   ├── breadcrumb.module.css
│   │   ├── breadcrumb.tsx
│   │   ├── button-group.module.css
│   │   ├── button-group.tsx
│   │   ├── button.tsx
│   │   ├── calendar.tsx
│   │   ├── card.tsx
│   │   ├── carousel.tsx
│   │   ├── chart.module.css
│   │   ├── chart.tsx
│   │   ├── checkbox.module.css
│   │   ├── checkbox.tsx
│   │   ├── collapsible.module.css
│   │   ├── collapsible.tsx
│   │   ├── command.module.css
│   │   ├── command.tsx
│   │   ├── context-menu.module.css
│   │   ├── context-menu.tsx
│   │   ├── dialog.module.css
│   │   ├── dialog.tsx
│   │   ├── drawer.module.css
│   │   ├── drawer.tsx
│   │   ├── dropdown-menu.module.css
│   │   ├── dropdown-menu.tsx
│   │   ├── empty.module.css
│   │   ├── empty.tsx
│   │   ├── field.module.css
│   │   ├── field.tsx
│   │   ├── form.module.css
│   │   ├── form.tsx
│   │   ├── hover-card.module.css
│   │   ├── hover-card.tsx
│   │   ├── input-otp.module.css
│   │   ├── input-otp.tsx
│   │   ├── input.module.css
│   │   ├── input.tsx
│   │   ├── item.module.css
│   │   ├── item.tsx
│   │   ├── kbd.module.css
│   │   ├── kbd.tsx
│   │   ├── label.module.css
│   │   ├── label.tsx
│   │   ├── menubar.module.css
│   │   ├── menubar.tsx
│   │   ├── navigation-menu.module.css
│   │   ├── navigation-menu.tsx
│   │   ├── notification-toast.tsx
│   │   ├── pagination.tsx
│   │   ├── popover.module.css
│   │   ├── popover.tsx
│   │   ├── progress.module.css
│   │   ├── progress.tsx
│   │   ├── radio-group.module.css
│   │   ├── radio-group.tsx
│   │   ├── resizable.module.css
│   │   ├── resizable.tsx
│   │   ├── safe-toast.tsx
│   │   ├── scroll-area.module.css
│   │   ├── scroll-area.tsx
│   │   ├── select.module.css
│   │   ├── select.tsx
│   │   ├── separator.module.css
│   │   ├── separator.tsx
│   │   ├── sheet.module.css
│   │   ├── sheet.tsx
│   │   ├── sidebar.tsx
│   │   ├── skeleton.module.css
│   │   ├── skeleton.tsx
│   │   ├── slider.module.css
│   │   ├── slider.tsx
│   │   ├── sonner.module.css
│   │   ├── sonner.tsx
│   │   ├── spinner.module.css
│   │   ├── spinner.tsx
│   │   ├── switch.module.css
│   │   ├── switch.tsx
│   │   ├── table.module.css
│   │   ├── table.tsx
│   │   ├── tabs.module.css
│   │   ├── tabs.tsx
│   │   ├── textarea.module.css
│   │   ├── textarea.tsx
│   │   ├── toast.module.css
│   │   ├── toast.tsx
│   │   ├── toaster.module.css
│   │   ├── toaster.tsx
│   │   ├── toggle-group.module.css
│   │   ├── toggle-group.tsx
│   │   ├── toggle.module.css
│   │   ├── toggle.tsx
│   │   ├── tooltip.module.css
│   │   ├── tooltip.tsx
│   │   ├── use-mobile.module.css
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   ├── ad-slot.tsx
│   ├── admin-badge.tsx
│   ├── AdminGuard.tsx
│   ├── AdMobBanner.tsx
│   ├── AdMobBannerPlacement.tsx
│   ├── AdMobLoader.tsx
│   ├── ai-support-chat.tsx
│   ├── AnimatedContentWrapper.tsx
│   ├── AnimatedMarkdown.tsx
│   ├── AnimatedSection.tsx
│   ├── ArticleSearch.tsx
│   ├── ArticleStats.tsx
│   ├── AuthGuard.tsx
│   ├── AutoTags.tsx
│   ├── CapacitorHandler.tsx
│   ├── ClientNavbar.tsx
│   ├── cookie-consent.tsx
│   ├── fallback-image.tsx
│   ├── floating-notifications.tsx
│   ├── FloatingAIButton.tsx
│   ├── footer.tsx
│   ├── header.tsx
│   ├── helpful-button.tsx
│   ├── LanguageSwitcher.tsx
│   ├── latest-news.tsx
│   ├── LeagueSwitcher.tsx
│   ├── MainContentWrapper.tsx
│   ├── navbar.tsx
│   ├── Pagination.tsx
│   ├── PublicOnly.tsx
│   ├── RelatedArticleCard.tsx
│   ├── RelatedArticles.tsx
│   ├── ReplyForm.tsx
│   ├── review-card.tsx
│   ├── safe-image.tsx
│   ├── scroll-to-top.tsx
│   ├── ScrollProgressBar.tsx
│   ├── ScrollReveal.tsx
│   ├── search-form.tsx
│   ├── SearchWithSuggestions.tsx
│   ├── ShareButtons.tsx
│   ├── SmartLink.tsx
│   ├── StorePromoCard.tsx
│   ├── SubscribeButton.tsx
│   ├── SubscribeSection.tsx
│   ├── testimonials-world-client.tsx
│   ├── theme-toggle.tsx
│   ├── TikTokProductRecommendation.tsx
│   ├── view-counter.tsx
│   └── whatsapp-float.tsx
content/
│   └── articles/
│       ├── 7-fitur-tersembunyi-windows-11-perbaiki-jaringan.md
│       ├── apa-itu-room-hp-dan-bahayanya-link-resmi-2025.md
│       ├── aplikasi-terblokir-firewall-windows-izinkan.md
│       ├── aplikasi-tidak-bisa-akses-internet-wifi-normal.md
│       ├── atasi-error-0x80240017-windows-update-tidak-bisa-jalan.md
│       ├── atasi-error-irql-not-less-or-equal-windows-11.md
│       ├── atasi-error-kernel-security-check-failure-windows-11.md
│       ├── atasi-file-corrupt-tidak-bisa-dibuka-di-windows.md
│       ├── atasi-hp-infinix-note-30-layar-bergaris.md
│       ├── atasi-hp-iphone-12-face-id-tidak-bekerja.md
│       ├── atasi-hp-iphone-13-pro-max-overheat-main-genshin.md
│       ├── atasi-hp-xiaomi-13-tidak-bisa-cas-cepat.md
│       ├── atasi-laptop-dell-g15-thermal-throttling-saat-streaming.md
│       ├── atasi-layar-sentuh-tidak-responsif-oppo-a78.md
│       ├── atasi-wifi-adapter-tidak-terdeteksi-di-device-manager.md
│       ├── atasi-wifi-sering-disconnect-sendiri-di-windows-10-11.md
│       ├── bahaya-software-bajakan-malware-kerusakan.md
│       ├── beri-izin-internet-aplikasi-android-windows.md
│       ├── bersihkan-cache-aplikasi-rusak-error-jaringan.md
│       ├── cara-agar-penyimpanan-hp-tidak-cepat-penuh.md
│       ├── cara-atasi-error-0x80070002-di-windows-11-saat-update.md
│       ├── cara-atasi-error-0x8007000f-device-tidak-berfungsi.md
│       ├── cara-atasi-error-0x80070020-proses-tidak-bisa-diakses.md
│       ├── cara-atasi-error-0x8007007e-dll-tidak-ditemukan.md
│       ├── cara-atasi-fps-drop-di-laptop-lenovo-legion-saat-main-pubg.md
│       ├── cara-atasi-hp-nge-lag-saat-main-game.md
│       ├── cara-atasi-laptop-cepat-panas-overheating.md
│       ├── cara-atasi-wifi-connected-tapi-no-internet-di-windows-11.md
│       ├── cara-atasi-wifi-tidak-mau-connect-di-xiaomi-redmi-note-12.md
│       ├── cara-backup-data-sebelum-servis-hp-laptop.md
│       ├── cara-backup-iphone-ke-pc-tanpa-itunes.md
│       ├── cara-backup-whatsapp-ke-google-drive-otomatis.md
│       ├── cara-bersihkan-kipas-laptop-gaming-tanpa-bongkar-total.md
│       ├── cara-bersihkan-ram-hp-agar-tidak-lemot.md
│       ├── cara-cek-keaslian-windows-office-laptop.md
│       ├── cara-fix-err-connection-reset-di-semua-browser.md
│       ├── cara-fix-err-ssl-protocol-error-website-tidak-bisa-dibuka.md
│       ├── cara-fix-error-0x80070057-parameter-tidak-benar.md
│       ├── cara-fix-error-0x80070643-instalasi-gagal-total.md
│       ├── cara-fix-error-bsod-critical-process-died-windows-10.md
│       ├── cara-fix-error-unmountable-boot-device-windows-11.md
│       ├── cara-fix-hp-samsung-m14-tidak-bisa-install-aplikasi.md
│       ├── cara-fix-hp-vivo-y27-lemot-setelah-update.md
│       ├── cara-fix-hp-xiaomi-redmi-12-wifi-lemot.md
│       ├── cara-fix-iphone-11-bootloop-setelah-ganti-baterai.md
│       ├── cara-fix-speaker-hp-infinix-hot-30-tidak-bunyi.md
│       ├── cara-ganti-thermal-paste-laptop-gaming-dengan-benar.md
│       ├── cara-gunakan-network-reset-windows-aman.md
│       ├── cara-hemat-baterai-hp-tahan-seharian.md
│       ├── cara-install-blackarch-linux-rufus-usb-bootable-2026.md
│       ├── cara-mempercepat-koneksi-wifi-indihome-di-rumah.md
│       ├── cara-mengatasi-error-0x8007000d-saat-install-aplikasi.md
│       ├── cara-mengatasi-error-0x8007000e-out-of-memory.md
│       ├── cara-mengatasi-error-0xc000007b-aplikasi-tidak-bisa-dibuka.md
│       ├── cara-mengatasi-hp-oppo-a58-mikrofon-tidak-berfungsi.md
│       ├── cara-mengatasi-hp-realme-11-pro-kamera-error.md
│       ├── cara-mengatasi-kamera-blur-di-vivo-v29.md
│       ├── cara-mengatasi-sinyal-hilang-timbul-samsung-s23.md
│       ├── cara-meningkatkan-sinyal-hp-tips-praktis.md
│       ├── cara-merawat-hp-awet-dan-tidak-mudah-rusak.md
│       ├── cara-optimasi-setting-genshin-impact-laptop-spek-rendah.md
│       ├── cara-perbaiki-driver-wifi-hilang-windows.md
│       ├── cara-percepat-koneksi-wifi-di-rumah.md
│       ├── cara-recover-data-dari-ssd-yang-gagal-boot.md
│       ├── cara-recover-foto-terhapus-di-hp-android-tanpa-root.md
│       ├── cara-recover-video-terhapus-di-iphone-tanpa-backup.md
│       ├── cara-setting-dns-cloudflare-1-1-1-1-di-windows-11.md
│       ├── cara-undervolting-cpu-laptop-asus-rog-untuk-turunkan-suhu.md
│       ├── cek-keaslian-windows-office-laptop.md
│       ├── deteksi-wifi-diblokir-isp-router-solusi.md
│       ├── dns-tidak-merespons-ganti-google-cloudflare.md
│       ├── emulator-ringan-untuk-pc-low-end-2026-link-resmi.md
│       ├── fix-error-0x800f0922-windows-10-gagal-install-update.md
│       ├── fix-error-dpc-watchdog-violation-bsod-laptop.md
│       ├── fix-error-inaccessible-boot-device-windows-11.md
│       ├── fix-error-video-tdr-failure-bsod-saat-main-game.md
│       ├── fix-laptop-acer-predator-shutdown-sendiri-saat-gaming.md
│       ├── fix-sd-card-korup-tidak-bisa-dibuka-di-hp-android.md
│       ├── ganti-mac-address-jaringan-dibatasi-aman.md
│       ├── google-up-beta-resmi-google-fitur-cara-aktivasi.md
│       ├── hp-bisa-hotspot-tapi-laptop-tidak-nyambung.md
│       ├── hp-cepat-panas-saat-pakai-hotspot-solusi.md
│       ├── hp-terhubung-wifi-tapi-tidak-bisa-internet.md
│       ├── ip-address-tidak-valid-windows-perbaikan.md
│       ├── laptop-lemot-setelah-update-windows.md
│       ├── masalah-roaming-jaringan-hp-stabilkan-sinyal.md
│       ├── masalah-wifi-hp-samsung-xiaomi-iphone-per-merek.md
│       ├── penyebab-hp-restart-sendiri-dan-solusinya.md
│       ├── penyimpanan-penuh-bikin-error-jaringan-hp.md
│       ├── perbedaan-ssd-dan-hdd-mana-lebih-awet.md
│       ├── powershell-diagnosa-masalah-wifi-pemula.md
│       ├── ram-naik-lagi-teknisi-capek-jelasin.md
│       ├── sharing-wifi-laptop-ke-hp-hotspot-windows.md
│       ├── solusi-dns-probe-finished-bad-config-chrome-error.md
│       ├── solusi-error-0x80070005-access-denied-windows-11.md
│       ├── solusi-error-memory-management-bsod-windows-10.md
│       ├── solusi-error-system-thread-exception-not-handled.md
│       ├── solusi-flashdisk-write-protected-tidak-bisa-dihapus.md
│       ├── solusi-hardisk-bunyi-klik-klik-tidak-terdeteksi.md
│       ├── solusi-hardisk-external-tidak-terdeteksi-di-windows-11.md
│       ├── solusi-hp-oppo-reno-8-baterai-cepat-habis.md
│       ├── solusi-hp-realme-c55-sering-restart-sendiri.md
│       ├── solusi-hp-samsung-a14-tidak-bisa-terima-otp.md
│       ├── solusi-hp-samsung-a54-cepat-panas-saat-charging.md
│       ├── solusi-hp-vivo-v27-fingerprint-error.md
│       ├── solusi-laptop-asus-tuf-fan-berisik-saat-idle.md
│       ├── solusi-laptop-bisa-connect-wifi-tapi-tidak-bisa-browsing.md
│       ├── solusi-laptop-hp-overtone-overheating-main-gta-v.md
│       ├── solusi-laptop-msi-gaming-cepat-panas-saat-main-valorant.md
│       ├── solusi-laptop-tidak-bisa-connect-wifi-kantor-802-1x.md
│       ├── undervolting-cpu-gpu-laptop-gaming-turun-panas.md
│       ├── whatsapp-instagram-tidak-bisa-terbuka-solusi.md
│       ├── wifi-terhubung-tapi-tidak-ada-internet-windows.md
│       ├── windows-11-24h2-fitur-resmi-microsoft.md
│       └── windows-11-25h2-harus-upgrade-cek-syarat-tpm-npu-pluton.md
data/
│   ├── careers.ts
│   ├── data-live-projects.ts
│   ├── pricing-plans.ts
│   ├── product-details.ts
│   ├── products.ts
│   └── tiktok-products.ts
hooks/
│   ├── use-mobile.ts
│   ├── use-toast.ts
│   ├── useAppPermissions.ts
│   ├── useAuth.ts
│   ├── useDeepLinkAuth.ts
│   ├── useGdprConsent.ts
│   ├── useNotification.ts
│   ├── useNotificationController.ts
│   ├── useNotifications.ts
│   ├── useOnScreen.ts
│   ├── useSmartLinkInterceptor.ts
│   ├── useSocialAuth.ts
│   ├── useSocialFollowers.ts
│   ├── useTheme.ts
│   └── useUserInfo.ts
keys/
knowledge/
│   ├── knowledge-content.ts
│   └── riznet-ai-knowledge-base.md
lib/
│   ├── actions/
│   │   ├── articles.ts
│   │   ├── feedback.ts
│   │   ├── follow-author.ts
│   │   ├── payment.ts
│   │   ├── reviews.ts
│   │   ├── sessions.ts
│   │   ├── subscribe.ts
│   │   ├── testimonials.ts
│   │   └── upgrade-subscription.ts
│   ├── ai/
│   │   ├── knowledge-content.ts
│   │   └── riznet-knowledge.ts
│   ├── api/
│   │   ├── admin.ts
│   │   ├── affiliate.ts
│   │   ├── ai-chat.ts
│   │   ├── articles.ts
│   │   ├── careers.ts
│   │   ├── cart.ts
│   │   ├── client.ts
│   │   ├── comments.ts
│   │   ├── community.ts
│   │   ├── edge-function.ts
│   │   ├── feedback.ts
│   │   ├── interactions.ts
│   │   ├── notifications.ts
│   │   ├── responses.ts
│   │   ├── reviews.ts
│   │   ├── service-testimonials.ts
│   │   ├── services.ts
│   │   ├── sessions.ts
│   │   ├── settings.ts
│   │   ├── software-image.ts
│   │   ├── subscribers.ts
│   │   ├── subscriptions.ts
│   │   ├── views.ts
│   │   └── world-testimonials.ts
│   ├── client-cache/
│   │   ├── auto-fetch.ts
│   │   ├── config.ts
│   │   ├── index.ts
│   │   ├── types.ts
│   │   └── utils.ts
│   ├── constants/
│   │   ├── currency.ts
│   │   ├── notifications.ts
│   │   ├── pricing.ts
│   │   ├── roles.ts
│   │   ├── routes.ts
│   │   ├── seo-tags.ts
│   │   ├── status.ts
│   │   ├── ui.ts
│   │   └── validation.ts
│   ├── dashboard/
│   │   └── constants.ts
│   ├── hooks/
│   │   ├── useCountdown.ts
│   │   ├── usePhoneNumberValidation.ts
│   │   └── useSubscriberCount.ts
│   ├── i18n/
│   │   └── getLocale.ts
│   ├── notifications/
│   │   ├── cache/
│   │   │   ├── index.ts
│   │   │   └── notification-cache.ts
│   │   ├── constants/
│   │   │   ├── actions.ts
│   │   │   ├── channels.ts
│   │   │   ├── index.ts
│   │   │   ├── priorities.ts
│   │   │   ├── sounds.ts
│   │   │   └── types.ts
│   │   ├── queue/
│   │   │   ├── index.ts
│   │   │   └── notification-queue.ts
│   │   ├── realtime/
│   │   │   ├── index.ts
│   │   │   └── realtime-service.ts
│   │   ├── reducer/
│   │   │   ├── actions.ts
│   │   │   ├── index.ts
│   │   │   ├── reducer.ts
│   │   │   └── state.ts
│   │   ├── services/
│   │   │   ├── index.ts
│   │   │   ├── notification-api.ts
│   │   │   └── notification-service.ts
│   │   ├── store/
│   │   │   ├── index.ts
│   │   │   └── store.ts
│   │   ├── utils/
│   │   │   ├── formatter.ts
│   │   │   ├── index.ts
│   │   │   ├── mapper.ts
│   │   │   └── validator.ts
│   │   └── index.ts
│   ├── permissions/
│   │   ├── index.ts
│   │   ├── permission.ts
│   │   └── roles.ts
│   ├── profile/
│   │   ├── index.ts
│   │   ├── profile-cache.ts
│   │   └── profile-service.ts
│   ├── security/
│   │   ├── alerts.ts
│   │   ├── audit-events.ts
│   │   ├── audit.ts
│   │   ├── auth-events.ts
│   │   ├── detect.ts
│   │   ├── index.ts
│   │   ├── rules.ts
│   │   ├── types.ts
│   │   └── utils.ts
│   ├── seo/
│   │   ├── article-schema.ts
│   │   ├── author-schema.ts
│   │   ├── og-mapping.json
│   │   └── schema-validation.ts
│   ├── supabase/
│   │   ├── admin.ts
│   │   ├── api.ts
│   │   ├── client.ts
│   │   ├── middleware.ts
│   │   ├── public.ts
│   │   ├── server-static.ts
│   │   └── server.ts
│   ├── types/
│   │   └── database.types.ts
│   ├── utils/
│   │   ├── auto-tag-generator.ts
│   │   ├── errors.ts
│   │   ├── generateFAQFromTitle.ts
│   │   ├── highlight-theme.ts
│   │   ├── inject-ads.ts
│   │   ├── ip-hash.ts
│   │   ├── phoneFormatter.ts
│   │   ├── sanitize.ts
│   │   ├── slugify.ts
│   │   └── time.ts
│   ├── admin-guard.ts
│   ├── admin.ts
│   ├── admob.ts
│   ├── ads-config.ts
│   ├── api-error.ts
│   ├── articles.ts
│   ├── auth-utils.ts
│   ├── config.ts
│   ├── dev-mode.ts
│   ├── getLocaleServer.ts
│   ├── legal-config.ts
│   ├── markdown-to-html.ts
│   ├── notifications-client.ts
│   ├── notifications.ts
│   ├── push.ts
│   ├── rbac.ts
│   ├── software-image-service.ts
│   ├── storage.ts
│   ├── subscription.ts
│   ├── tiktok-affiliate.ts
│   ├── toxic-filter.ts
│   ├── trending.ts
│   └── utils.ts
logs/
│   └── seo-report.json
messages/
│   ├── en.json
│   └── id.json
providers/
│   ├── AuthProvider.tsx
│   ├── index.ts
│   ├── notification-context.ts
│   └── NotificationProvider.tsx
public/
│   ├── .well-known/
│   │   └── assetlinks.json
│   ├── assets/
│   │   ├── advanced-saas.webp
│   │   ├── business-pro.webp
│   │   ├── business-web-app.webp
│   │   ├── custom-enterprise.webp
│   │   ├── def.png
│   │   ├── def1.png
│   │   ├── def2.png
│   │   ├── def3.png
│   │   ├── def4.png
│   │   ├── def5.png
│   │   ├── def6.png
│   │   ├── def7.png
│   │   ├── ecommerce-pro.webp
│   │   ├── enterprise-platform.webp
│   │   ├── foto-teknisi.webp
│   │   ├── logo.png
│   │   ├── logo.webp
│   │   ├── per.png
│   │   ├── per1.png
│   │   ├── per2.png
│   │   ├── per3.png
│   │   ├── per4.png
│   │   ├── per5.png
│   │   ├── per6.png
│   │   ├── personal-site.webp
│   │   └── starter.webp
│   ├── fonts/
│   │   ├── Geist/
│   │   │   ├── otf/
│   │   │   │   ├── Geist-Black.otf
│   │   │   │   ├── Geist-BlackItalic.otf
│   │   │   │   ├── Geist-Bold.otf
│   │   │   │   ├── Geist-BoldItalic.otf
│   │   │   │   ├── Geist-ExtraBold.otf
│   │   │   │   ├── Geist-ExtraBoldItalic.otf
│   │   │   │   ├── Geist-ExtraLight.otf
│   │   │   │   ├── Geist-ExtraLightItalic.otf
│   │   │   │   ├── Geist-Light.otf
│   │   │   │   ├── Geist-LightItalic.otf
│   │   │   │   ├── Geist-Medium.otf
│   │   │   │   ├── Geist-MediumItalic.otf
│   │   │   │   ├── Geist-Regular.otf
│   │   │   │   ├── Geist-RegularItalic.otf
│   │   │   │   ├── Geist-SemiBold.otf
│   │   │   │   ├── Geist-SemiBoldItalic.otf
│   │   │   │   ├── Geist-Thin.otf
│   │   │   │   └── Geist-ThinItalic.otf
│   │   │   ├── ttf/
│   │   │   │   ├── Geist-Black.ttf
│   │   │   │   ├── Geist-BlackItalic.ttf
│   │   │   │   ├── Geist-Bold.ttf
│   │   │   │   ├── Geist-BoldItalic.ttf
│   │   │   │   ├── Geist-ExtraBold.ttf
│   │   │   │   ├── Geist-ExtraBoldItalic.ttf
│   │   │   │   ├── Geist-ExtraLight.ttf
│   │   │   │   ├── Geist-ExtraLightItalic.ttf
│   │   │   │   ├── Geist-Light.ttf
│   │   │   │   ├── Geist-LightItalic.ttf
│   │   │   │   ├── Geist-Medium.ttf
│   │   │   │   ├── Geist-MediumItalic.ttf
│   │   │   │   ├── Geist-Regular.ttf
│   │   │   │   ├── Geist-RegularItalic.ttf
│   │   │   │   ├── Geist-SemiBold.ttf
│   │   │   │   ├── Geist-SemiBoldItalic.ttf
│   │   │   │   ├── Geist-Thin.ttf
│   │   │   │   └── Geist-ThinItalic.ttf
│   │   │   ├── variable/
│   │   │   │   ├── Geist-Italic[wght].ttf
│   │   │   │   └── Geist[wght].ttf
│   │   │   └── webfonts/
│   │   │       ├── Geist-Black.woff2
│   │   │       ├── Geist-BlackItalic.woff2
│   │   │       ├── Geist-Bold.woff2
│   │   │       ├── Geist-BoldItalic.woff2
│   │   │       ├── Geist-ExtraBold.woff2
│   │   │       ├── Geist-ExtraBoldItalic.woff2
│   │   │       ├── Geist-ExtraLight.woff2
│   │   │       ├── Geist-ExtraLightItalic.woff2
│   │   │       ├── Geist-Italic[wght].woff2
│   │   │       ├── Geist-Light.woff2
│   │   │       ├── Geist-LightItalic.woff2
│   │   │       ├── Geist-Medium.woff2
│   │   │       ├── Geist-MediumItalic.woff2
│   │   │       ├── Geist-Regular.woff2
│   │   │       ├── Geist-RegularItalic.woff2
│   │   │       ├── Geist-SemiBold.woff2
│   │   │       ├── Geist-SemiBoldItalic.woff2
│   │   │       ├── Geist-Thin.woff2
│   │   │       ├── Geist-ThinItalic.woff2
│   │   │       └── Geist[wght].woff2
│   │   └── GeistMono/
│   │       ├── otf/
│   │       │   ├── GeistMono-Black.otf
│   │       │   ├── GeistMono-BlackItalic.otf
│   │       │   ├── GeistMono-Bold.otf
│   │       │   ├── GeistMono-BoldItalic.otf
│   │       │   ├── GeistMono-ExtraBold.otf
│   │       │   ├── GeistMono-ExtraBoldItalic.otf
│   │       │   ├── GeistMono-ExtraLight.otf
│   │       │   ├── GeistMono-ExtraLightItalic.otf
│   │       │   ├── GeistMono-Italic.otf
│   │       │   ├── GeistMono-Light.otf
│   │       │   ├── GeistMono-LightItalic.otf
│   │       │   ├── GeistMono-Medium.otf
│   │       │   ├── GeistMono-MediumItalic.otf
│   │       │   ├── GeistMono-Regular.otf
│   │       │   ├── GeistMono-SemiBold.otf
│   │       │   ├── GeistMono-SemiBoldItalic.otf
│   │       │   ├── GeistMono-Thin.otf
│   │       │   └── GeistMono-ThinItalic.otf
│   │       ├── ttf/
│   │       │   ├── GeistMono-Black.ttf
│   │       │   ├── GeistMono-BlackItalic.ttf
│   │       │   ├── GeistMono-Bold.ttf
│   │       │   ├── GeistMono-BoldItalic.ttf
│   │       │   ├── GeistMono-ExtraBold.ttf
│   │       │   ├── GeistMono-ExtraBoldItalic.ttf
│   │       │   ├── GeistMono-ExtraLight.ttf
│   │       │   ├── GeistMono-ExtraLightItalic.ttf
│   │       │   ├── GeistMono-Italic.ttf
│   │       │   ├── GeistMono-Light.ttf
│   │       │   ├── GeistMono-LightItalic.ttf
│   │       │   ├── GeistMono-Medium.ttf
│   │       │   ├── GeistMono-MediumItalic.ttf
│   │       │   ├── GeistMono-Regular.ttf
│   │       │   ├── GeistMono-SemiBold.ttf
│   │       │   ├── GeistMono-SemiBoldItalic.ttf
│   │       │   ├── GeistMono-Thin.ttf
│   │       │   └── GeistMono-ThinItalic.ttf
│   │       ├── variable/
│   │       │   ├── GeistMono-Italic[wght].ttf
│   │       │   └── GeistMono[wght].ttf
│   │       └── webfonts/
│   │           ├── GeistMono-Black.woff2
│   │           ├── GeistMono-BlackItalic.woff2
│   │           ├── GeistMono-Bold.woff2
│   │           ├── GeistMono-BoldItalic.woff2
│   │           ├── GeistMono-ExtraBold.woff2
│   │           ├── GeistMono-ExtraBoldItalic.woff2
│   │           ├── GeistMono-ExtraLight.woff2
│   │           ├── GeistMono-ExtraLightItalic.woff2
│   │           ├── GeistMono-Italic.woff2
│   │           ├── GeistMono-Italic[wght].woff2
│   │           ├── GeistMono-Light.woff2
│   │           ├── GeistMono-LightItalic.woff2
│   │           ├── GeistMono-Medium.woff2
│   │           ├── GeistMono-MediumItalic.woff2
│   │           ├── GeistMono-Regular.woff2
│   │           ├── GeistMono-SemiBold.woff2
│   │           ├── GeistMono-SemiBoldItalic.woff2
│   │           ├── GeistMono-Thin.woff2
│   │           ├── GeistMono-ThinItalic.woff2
│   │           └── GeistMono[wght].woff2
│   ├── icons/
│   │   ├── facebook.svg
│   │   ├── feedback.webp
│   │   ├── instagram.svg
│   │   ├── tiktok.svg
│   │   ├── Twitter.svg
│   │   ├── whatsapp.svg
│   │   ├── whatsapp.webp
│   │   └── youtube.svg
│   ├── images/
│   │   ├── blog/
│   │   │   ├── blackarch-install-banner.webp
│   │   │   ├── DPC_WATCHDOG_VIOLATION.webp
│   │   │   ├── emulator-banner.webp
│   │   │   ├── fixspeakerinfinix.webp
│   │   │   ├── ram-full-illustration.webp
│   │   │   └── win11-25h2-banner.webp
│   │   └── logo.webp
│   ├── og/
│   │   ├── 7-fitur-tersembunyi-windows-11-perbaiki-jaringan.webp
│   │   ├── apa-itu-room-hp-dan-bahayanya-link-resmi-2026.webp
│   │   ├── aplikasi-terblokir-firewall-windows-izinkan.webp
│   │   ├── aplikasi-tidak-bisa-akses-internet-wifi-normal.webp
│   │   ├── atasi-error-0x80240017-windows-update-tidak-bisa-jalan.webp
│   │   ├── atasi-error-irql-not-less-or-equal-windows-11.webp
│   │   ├── atasi-error-kernel-security-check-failure-windows-11.webp
│   │   ├── atasi-file-corrupt-tidak-bisa-dibuka-di-windows.webp
│   │   ├── atasi-hp-infinix-note-30-layar-bergaris.webp
│   │   ├── atasi-hp-iphone-12-face-id-tidak-bekerja.webp
│   │   ├── atasi-hp-iphone-13-pro-max-overheat-main-genshin.webp
│   │   ├── atasi-hp-xiaomi-13-tidak-bisa-cas-cepat.webp
│   │   ├── atasi-laptop-dell-g15-thermal-throttling-saat-streaming.webp
│   │   ├── atasi-layar-sentuh-tidak-responsif-oppo-a78.webp
│   │   ├── atasi-wifi-adapter-tidak-terdeteksi-di-device-manager.webp
│   │   ├── atasi-wifi-sering-disconnect-sendiri-di-windows-10-11.webp
│   │   ├── bahaya-software-bajakan-malware-kerusakan.webp
│   │   ├── beri-izin-internet-aplikasi-android-windows.webp
│   │   ├── bersihkan-cache-aplikasi-rusak-error-jaringan.webp
│   │   ├── cara-agar-penyimpanan-hp-tidak-cepat-penuh.webp
│   │   ├── cara-atasi-error-0x80070002-di-windows-11-saat-update.webp
│   │   ├── cara-atasi-error-0x8007000f-device-tidak-berfungsi.webp
│   │   ├── cara-atasi-error-0x80070020-proses-tidak-bisa-diakses.webp
│   │   ├── cara-atasi-error-0x8007007e-dll-tidak-ditemukan.webp
│   │   ├── cara-atasi-fps-drop-di-laptop-lenovo-legion-saat-main-pubg.webp
│   │   ├── cara-atasi-hp-nge-lag-saat-main-game.webp
│   │   ├── cara-atasi-laptop-cepat-panas-overheating.webp
│   │   ├── cara-atasi-wifi-connected-tapi-no-internet-di-windows-11.webp
│   │   ├── cara-atasi-wifi-tidak-mau-connect-di-xiaomi-redmi-note-12.webp
│   │   ├── cara-backup-data-sebelum-servis-hp-laptop.webp
│   │   ├── cara-backup-iphone-ke-pc-tanpa-itunes.webp
│   │   ├── cara-backup-whatsapp-ke-google-drive-otomatis.webp
│   │   ├── cara-bersihkan-kipas-laptop-gaming-tanpa-bongkar-total.webp
│   │   ├── cara-bersihkan-ram-hp-agar-tidak-lemot.webp
│   │   ├── cara-cek-keaslian-windows-office-laptop.webp
│   │   ├── cara-fix-err-connection-reset-di-semua-browser.webp
│   │   ├── cara-fix-err-ssl.webp
│   │   ├── cara-fix-error-0x80070057-parameter-tidak-benar.webp
│   │   ├── cara-fix-error-0x80070643-instalasi-gagal-total.webp
│   │   ├── cara-fix-error-bsod-critical-process-died-windows-10-11.webp
│   │   ├── cara-fix-error-unmountable-boot-device-windows-11.webp
│   │   ├── cara-fix-hp-samsung-m14-tidak-bisa-install-aplikasi.webp
│   │   ├── cara-fix-hp-vivo-y27-lemot-setelah-update.webp
│   │   ├── cara-fix-hp-xiaomi-redmi-12-wifi-lemot.webp
│   │   ├── cara-fix-iphone-11-bootloop-setelah-ganti-baterai.webp
│   │   ├── cara-fix-speaker-hp-infinix-hot-30-tidak-bunyi.webp
│   │   ├── cara-ganti-thermal-paste-laptop-gaming-dengan-benar.webp
│   │   ├── cara-gunakan-network-reset-windows-aman.webp
│   │   ├── cara-hemat-baterai-hp-tahan-seharian.webp
│   │   ├── cara-install-blackarch-linux-rufus-usb-bootable-2026.webp
│   │   ├── cara-mempercepat-koneksi-wifi-indihome-di-rumah.webp
│   │   ├── cara-mengatasi-error-0x8007000d-saat-install-aplikasi.webp
│   │   ├── cara-mengatasi-error-0x8007000e-out-of-memory.webp
│   │   ├── cara-mengatasi-error-0xc000007b-aplikasi-tidak-bisa-dibuka.webp
│   │   ├── cara-mengatasi-hp-oppo-a58-mikrofon-tidak-berfungsi.webp
│   │   ├── cara-mengatasi-hp-realme-11-pro-kamera-error.webp
│   │   ├── cara-mengatasi-kamera-blur-di-vivo-v29.webp
│   │   ├── cara-mengatasi-sinyal-hilang-timbul-samsung-s23.webp
│   │   ├── cara-meningkatkan-sinyal-hp-tips-praktis.webp
│   │   ├── cara-merawat-hp-awet-dan-tidak-mudah-rusak.webp
│   │   ├── cara-optimasi-setting-genshin-impact-laptop-spek-rendah.webp
│   │   ├── cara-perbaiki-driver-wifi-hilang-windows.webp
│   │   ├── cara-percepat-koneksi-wifi-di-rumah.webp
│   │   ├── cara-recover-data-dari-ssd-yang-gagal-boot.webp
│   │   ├── cara-recover-foto-terhapus-di-hp-android-tanpa-root.webp
│   │   ├── cara-recover-video-terhapus-di-iphone-tanpa-backup.webp
│   │   ├── cara-setting-dns-cloudflare-1-1-1-1-di-windows-11.webp
│   │   ├── cara-undervolting-cpu-laptop-asus-rog-untuk-turunkan-suhu.webp
│   │   ├── cek-keaslian-windows-office-laptop.webp
│   │   ├── default.jpg
│   │   ├── default.webp
│   │   ├── deteksi-wifi-diblokir-isp-router-solusi.webp
│   │   ├── dns-tidak-merespons-ganti-google-cloudflare.webp
│   │   ├── emulator-ringan-untuk-pc-low-end-2025-link-resmi.webp
│   │   ├── emulator-ringan-untuk-pc-low-end-2026-link-resmi.webp
│   │   ├── fix-error-0x800f0922-windows-10-gagal-install-update.webp
│   │   ├── fix-error-dpc-watchdog-violation-bsod-laptop.webp
│   │   ├── fix-error-inaccessible-boot-device-windows-11.webp
│   │   ├── fix-error-video-tdr-failure-bsod-saat-main-game.webp
│   │   ├── fix-laptop-acer-predator-shutdown-sendiri-saat-gaming.webp
│   │   ├── fix-sd-card-korup-tidak-bisa-dibuka-di-hp-android.webp
│   │   ├── foto-teknisi.webp
│   │   ├── ft1.webp
│   │   ├── ganti-mac-address-jaringan-dibatasi-aman.webp
│   │   ├── google-up-beta-resmi-google-fitur-cara-aktivasi.webp
│   │   ├── hp-bisa-hotspot-tapi-laptop-tidak-nyambung.webp
│   │   ├── hp-cepat-panas-saat-pakai-hotspot-solusi.webp
│   │   ├── hp-terhubung-wifi-tapi-tidak-bisa-internet.webp
│   │   ├── ip-address-tidak-valid-windows-perbaikan.webp
│   │   ├── laptop-lemot-setelah-update-windows.webp
│   │   ├── masalah-roaming-jaringan-hp-stabilkan-sinyal.webp
│   │   ├── masalah-wifi-hp-samsung-xiaomi-iphone-per-merek.webp
│   │   ├── penyebab-hp-restart-sendiri-dan-solusinya.webp
│   │   ├── penyimpanan-penuh-bikin-error-jaringan-hp.webp
│   │   ├── perbedaan-ssd-dan-hdd-mana-lebih-awet.webp
│   │   ├── powershell-diagnosa-masalah-wifi-pemula.webp
│   │   ├── ram-naik-lagi-teknisi-capek-jelasin.webp
│   │   ├── sharing-wifi-laptop-ke-hp-hotspot-windows.webp
│   │   ├── solusi-dns-probe-finished-bad-config-chrome-error.webp
│   │   ├── solusi-error-0x80070005-access-denied-windows-11.webp
│   │   ├── solusi-error-memory-management-bsod-windows-10.webp
│   │   ├── solusi-error-system-thread-exception-not-handled.webp
│   │   ├── solusi-flashdisk-write-protected-tidak-bisa-dihapus.webp
│   │   ├── solusi-hardisk-bunyi-klik-klik-tidak-terdeteksi.webp
│   │   ├── solusi-hardisk-external-tidak-terdeteksi-di-windows-11.webp
│   │   ├── solusi-hp-oppo-reno-8-baterai-cepat-habis.webp
│   │   ├── solusi-hp-realme-c55-sering-restart-sendiri.webp
│   │   ├── solusi-hp-samsung-a14-tidak-bisa-terima-otp.webp
│   │   ├── solusi-hp-samsung-a54-cepat-panas-saat-charging.webp
│   │   ├── solusi-hp-vivo-v27-fingerprint-error.webp
│   │   ├── solusi-laptop-asus-tuf-fan-berisik-saat-idle.webp
│   │   ├── solusi-laptop-bisa-connect-wifi-tapi-tidak-bisa-browsing.webp
│   │   ├── solusi-laptop-hp-overtone-overheating-main-gta-v.webp
│   │   ├── solusi-laptop-msi-gaming-cepat-panas-saat-main-valorant.webp
│   │   ├── solusi-laptop-tidak-bisa-connect-wifi-kantor-802-1x.webp
│   │   ├── undervolting-cpu-gpu-laptop-gaming-turun-panas.webp
│   │   ├── whatsapp-instagram-tidak-bisa-terbuka-solusi.webp
│   │   ├── wifi-terhubung-tapi-tidak-ada-internet-windows.webp
│   │   ├── windows-11-24h2-fitur-resmi-microsoft.webp
│   │   └── windows-11-25h2-harus-upgrade-cek-syarat-tpm-npu-pluton.webp
│   ├── testimonials/
│   │   └── rachel-williams.webp
│   ├── uploads/
│   ├── ads.txt
│   ├── android-chrome-192x192.png
│   ├── android-chrome-512x512.png
│   ├── android-icon-144x144.png
│   ├── app-ads.txt
│   ├── apple-touch-icon.png
│   ├── atom.xml
│   ├── BingSiteAuth.xml
│   ├── browserconfig.xml
│   ├── default.webp
│   ├── facebook.svg
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── favicon.ico
│   ├── foto-teknisi.webp
│   ├── google08c218f935da0411.html
│   ├── icon-512x512-maskable.webp
│   ├── icon-512x512.webp
│   ├── icon-light-32x32.webp
│   ├── instagram.svg
│   ├── llms.txt
│   ├── logo.webp
│   ├── manifest.json
│   ├── og.jpg
│   ├── og.webp
│   ├── placeholder-avatar.webp
│   ├── placeholder-logo.svg
│   ├── placeholder-logo.webp
│   ├── placeholder-user.webp
│   ├── placeholder.svg
│   ├── placeholder.webp
│   ├── profiles.webp
│   ├── robots.txt
│   ├── rss.xml
│   ├── sitemap.xml
│   ├── sw.js
│   ├── tiktok.svg
│   ├── whatsapp.svg
│   └── youtube.svg
scripts/
│   ├── seo/
│   │   ├── generate-all.mjs
│   │   ├── generate-og-mapping.mjs
│   │   ├── generate-robots.mjs
│   │   ├── generate-schema-validation.mjs
│   │   ├── generate-sitemap.mjs
│   │   └── validate-frontmatter.mjs
│   ├── 01-create-tables.sql
│   ├── 02-enable-rls.sql
│   ├── 03-seed-data.sql
│   ├── 04-create-functions.sql
│   ├── auto-index-articles.ts
│   ├── check-articles.ps1
│   ├── compress-images.js
│   ├── extract-tokopedia-images.mjs
│   ├── generate-kb.mjs
│   ├── generate-llms-txt.js
│   ├── generate-readme.mjs
│   ├── generate-sw.mjs
│   ├── importArticles.js
│   ├── kb-template.md
│   ├── kompress-webp.ps1
│   ├── patch-geist.js
│   ├── pp.mjs
│   ├── ppp.mjs
│   ├── seed-articles-direct.ts
│   ├── seed-articles.sql
│   ├── seed-authors.ts
│   ├── setup-auth.ts
│   ├── setup-knowledge-base.mjs
│   ├── setup-riznet.ps1
│   ├── simple-updater.mjs
│   ├── supabase-admin.ts
│   ├── update-images-to-webp.ps1
│   └── validate-env.ts
supabase/
│   ├── .temp/
│   │   ├── cli-latest
│   │   ├── gotrue-version
│   │   ├── linked-project.json
│   │   ├── pooler-url
│   │   ├── postgres-version
│   │   ├── project-ref
│   │   ├── rest-version
│   │   ├── storage-migration
│   │   └── storage-version
│   ├── functions/
│   │   ├── _shared/
│   │   │   ├── audit.ts
│   │   │   ├── auth.ts
│   │   │   ├── cors.ts
│   │   │   ├── errors.ts
│   │   │   ├── rate-limit.ts
│   │   │   └── supabase.ts
│   │   ├── admin-analytics/
│   │   │   ├── .npmrc
│   │   │   ├── deno.json
│   │   │   └── index.ts
│   │   ├── admin-comments/
│   │   │   └── index.ts
│   │   ├── admin-dashboard/
│   │   │   ├── .npmrc
│   │   │   ├── deno.json
│   │   │   └── index.ts
│   │   ├── admin-reviews/
│   │   │   └── index.ts
│   │   ├── admin-services/
│   │   │   └── index.ts
│   │   ├── admin-users/
│   │   │   ├── .npmrc
│   │   │   ├── deno.json
│   │   │   └── index.ts
│   │   ├── ai-chat/
│   │   │   ├── .npmrc
│   │   │   ├── deno.json
│   │   │   └── index.ts
│   │   ├── careers-api/
│   │   │   ├── deno.json
│   │   │   └── index.ts
│   │   ├── comments/
│   │   │   └── index.ts
│   │   ├── community-chat/
│   │   │   ├── deno.json
│   │   │   └── index.ts
│   │   ├── community-discussions/
│   │   │   └── index.ts
│   │   ├── feedback/
│   │   │   ├── .npmrc
│   │   │   ├── deno.json
│   │   │   └── index.ts
│   │   ├── fetch-software-image/
│   │   │   ├── .npmrc
│   │   │   ├── deno.json
│   │   │   └── index.ts
│   │   ├── interactions/
│   │   │   ├── .npmrc
│   │   │   ├── deno.json
│   │   │   └── index.ts
│   │   ├── notifications/
│   │   │   ├── .npmrc
│   │   │   ├── deno.json
│   │   │   └── index.ts
│   │   ├── notify-followers/
│   │   │   └── index.ts
│   │   ├── reviews-api/
│   │   │   ├── deno.json
│   │   │   └── index.ts
│   │   ├── service-testimonials/
│   │   │   └── index.ts
│   │   ├── services/
│   │   │   ├── .npmrc
│   │   │   ├── deno.json
│   │   │   └── index.ts
│   │   ├── services-api/
│   │   │   ├── deno.json
│   │   │   └── index.ts
│   │   ├── settings/
│   │   │   └── index.ts
│   │   ├── settings-api-keys/
│   │   │   └── index.ts
│   │   ├── settings-appearance/
│   │   │   └── index.ts
│   │   ├── settings-avatar/
│   │   │   ├── deno.json
│   │   │   └── index.ts
│   │   ├── settings-check-payment/
│   │   │   └── index.ts
│   │   ├── settings-create-payment/
│   │   │   └── index.ts
│   │   ├── settings-delete-account/
│   │   │   └── index.ts
│   │   ├── settings-export-data/
│   │   │   └── index.ts
│   │   ├── settings-invoice/
│   │   │   └── index.ts
│   │   ├── settings-notifications/
│   │   │   └── index.ts
│   │   ├── settings-password/
│   │   │   └── index.ts
│   │   ├── settings-privacy/
│   │   │   └── index.ts
│   │   ├── settings-profile/
│   │   │   └── index.ts
│   │   ├── settings-sessions/
│   │   │   ├── deno.json
│   │   │   └── index.ts
│   │   ├── settings-team/
│   │   │   └── index.ts
│   │   ├── settings-verify-subscription/
│   │   │   └── index.ts
│   │   ├── smooth-action/
│   │   │   └── index.ts
│   │   ├── subscribers/
│   │   │   └── index.ts
│   │   └── deno.json
│   ├── migrations/
│   │   ├── 20260705000000_create_notifications_table.sql
│   │   └── 20260705000001_create_cart_and_orders.sql
│   └── config.toml
types/
│   ├── activity-log.ts
│   ├── admin.ts
│   ├── article.ts
│   ├── auth.ts
│   ├── comment.ts
│   ├── css.d.ts
│   ├── global.d.ts
│   ├── highlightjs-solidity.d.ts
│   ├── index.ts
│   ├── notification.ts
│   ├── permission.ts
│   ├── profile.ts
│   ├── review-vote.ts
│   ├── review.ts
│   ├── service.ts
│   ├── supabase.ts
│   └── types.ts
.env.local
.eslintrc.json
.gitignore
.vercelignore
capacitor.config.ts
components.json
deno.json
fix-auth.ps1
middleware.ts
next-env.d.ts
next.config.mjs
package.json
pnpm-lock.yaml
pnpm-workspace.yaml
postcss.config.js
README.md
supabase.exe
tailwind.config.ts
tsconfig.json
tsconfig.tsbuildinfo
vercel.json
```

### Key Files

- **`README.md`**  
  - This auto-generated documentation file
- **`package.json`**  
  - Name: `riznet-project` | Version: `0.6.4`
- **`app/`**, **`components/`**, **`lib/`**  
  - Core Next.js App Router architecture
- **`public/`**  
  - Static assets: logos, favicons, Open Graph images
- **`scripts/`**  
  - Automation tooling (including this generator)

---


## Tech Stack

- **Framework**: Next.js 16.1.2 (App Router) stale Turbopack + TypeScript 
- **Styling**: Tailwind CSS + shadcn/ui  
- **Backend**: Supabase (PostgreSQL, Auth, Storage)  
- **Deployment**: Vercel  
- **Tooling**: ESLint, Prettier, strict TypeScript  
- **PWA & SEO Optimizations**:  
  - `<meta name="theme-color">`  
  - `apple-touch-icon`, `manifest.webmanifest`  
  - Schema.org structured data (`LocalBusiness`, `Service`)

---

## Capasitor & Android Studio Build

This website is fully configured as a **Progressive Capasitor(Out)** with:
- Valid `manifest.json`
- Auto-generated Service Worker (`sw.js`) on build
- Proper icons and theme color for installable experience


### Regenerate this README:
```bash
node scripts/importArticles.js
pnpm build  
pnpm run kb:generate
node scripts/compress-images.js
pnpm run seo:generate
pnpm run updater
pnpm exec tsx scripts/simple-updater.mjs
node scripts/generate-sw.mjs
node scripts/generate-readme.mjs
node scripts/generate-llms-txt.js
pnpm seed:articles
pnpm exec tsx scripts/auto-index-articles.ts
supabase functions deploy admin-analytics --no-verify-jwt
supabase functions deploy admin-comments --no-verify-jwt
supabase functions deploy admin-reviews --no-verify-jwt
supabase functions deploy interactions --no-verify-jwt

git restore android/

vercel --archive=tgz

Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force out -ErrorAction SilentlyContinue

vercel link
vercel --prod --archive=tgz
vercel --prod --archive=tgz --yes

Remove-Item -Recurse -Force android
vercel --prod --archive=tgz --yes

npx cap sync android
npx cap open android

.gradlew.bat clean
.gradlew.bat assembleRelease
.gradlew.bat assembleDebug
```

---

## Contact

- **24/7 WhatsApp**: [+62 822-5766-0240](https://wa.me/6282257660240)  
- **Workshop Address**: Jl. Melati No.10, Central Jakarta  
- **Website**: [https://riznetofficial.com/](https://riznetofficial.com/)

---

_ This README was auto-generated by `scripts/generate-readme.mjs` on 14/09/2026, 05.02.19._  
© 2021–2026 Riz.Net Official. All rights reserved.
