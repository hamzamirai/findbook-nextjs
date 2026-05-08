FindMyBook — Project & Feature Analysis
A cross-platform AI book cataloguer (iOS, macOS, visionOS, tvOS, watchOS) built with SwiftUI + SwiftData + Firebase + RevenueCat. Below is a synthesis of what's actually shipped in the codebase, organized to mirror the CHANGELOG.md.

1. Core Product Features
   Book identification & metadata (the original product)
   Camera scan + OCR — Shared/Views/Camera/, Shared/ViewModels/UI/OCRService.swift. Vision OCR on-device, then AI parsing of cover/title page.
   Barcode scan — BarcodeScannerService.swift + BarcodeScanViewModel.swift.
   ISBN lookup — ISBNLookupService.swift hits Google Books / OpenLibrary.
   Manual search with AI completion — ManualSearchView.swift, ManualSearchViewModel.swift.
   Voice search — VoiceSearchService.swift + VoiceSearchView.swift.
   AI providers — AIManager routes to OpenAI, Gemini, or CloudFunctionAIService (server-authoritative path with ServerAIModel.swift).
   Recommendations / Next Read / Top Lists — Shared/Views/Book/, Shared/Views/TopListBooks/, with Firestore-backed monthly trends cache.
   Library & history
   SwiftData persistence — BookRecord, ScanHistoryRecord, APIUsageRecord, MonthlyTrendBook.
   Favorites + History + Quiz history with shimmer loading states.
   CloudKit sync — CloudKitSyncManager.swift, surfaced in CloudSyncStatusView.swift.
   Quiz mini-game
   Difficulty selection, generation loading, question/results screens — Shared/Views/Quiz/.
   QuizService + QuizViewModel.
   Credit-aware: low-credit and rate-limit dialogs gate access.
2. Monetization (the recent push — matches CHANGELOG "Fixed/Changed")
   Credit & subscription system
   MiraiMonetization v2 integration — FindMyBookPurchaseHandler now routes credit packs through SubscriptionManager.purchaseCredits(package:) and subscriptions through SubscriptionManager.purchase(package:) (no more selectedPackage side-effects, no direct Purchases.shared.purchase()).
   Optimistic credit UI — BookCreditService area now uses optimisticCreditIncrease(credits:); webhook reconciles ~2s later.
   Subscription tiers — ProductConfiguration.swift, SubscriptionLimitsConfiguration.swift, PricingCalculator.swift, RateLimitManager.swift.
   Subscription status card — SubscriptionStatusSection.swift now shows correct tier name + "credits/month • daily max" row.
   Cloud functions are canonical in MiraiMonetization (deploy:findmybook); cloud-functions-backup/ in this repo is stale.
   Paywall & plans
   [PaywallView, PlansView, PackageSelectionView] migrated to v2 signatures (no stale authVM param on credit-pack purchase).
   CreditsCard.swift, PlanBadge.swift, UpgradeButton.swift, RewardedAccessSection.swift.
   Credit history view + observable refresh pattern (500 ms post-paywall sync) documented in CLAUDE.md.
3. Auth & Account
   Email/social/anonymous via AuthViewModel + extensions (Shared/ViewModels/Auth/).
   AnonymousUserBanner, AccountMergeView for upgrade flow.
   AccountDeletionService + DataExportService for GDPR.
4. Privacy & Compliance (CHANGELOG "Changed")
   PrivacyInfo.xcprivacy fixed across all 5 targets (iOS/macOS/visionOS/tvOS/watchOS):
   Typo NSPrivacyCollectedDataTypePhotosorVideos → …PhotosOrVideos.
   Removed invalid purpose …FraudPreventionSecurityAndCompliance.
   Added missing AdMob/AppTrackingTransparency disclosure on iOS+tvOS (NSPrivacyTracking=true, 5 Google ad domains, AdvertisingData, Device ID third-party advertising purpose).
   Audit captured in Docs/APP-PRIVACY-REPORT.md.
5. Feedback / Support (CHANGELOG "Added")
   MiraiFeedback integration — FindMyBookFeedbackConfig.swift wires FeedbackConfigurationProtocol + SubscriptionInfoProvider.
   Profile → Settings shows Help & Support / Feature Requests / Public Roadmap rows.
   158 FeedbackLocalizationKeys added across 28 languages with LocalizationKeys.Feedback typealias bridge.
   Replaced placeholder HelpView.swift with MiraiFeedbackUI.HelpView.
6. UX / Onboarding / Settings
   Onboarding — language selection, book-data language, notifications permission (Shared/Views/Onboarding/).
   Dark mode — full adaptive AppColors(for:) system, ~503 references migrated, brand blue #181349 becomes the dark background (AppearanceView.swift, AppearanceManager.swift).
   AI Warning Banner — AIWarningBanner.swift.
   Settings: AI settings, language picker, notification settings, cloud sync status, account deletion, data export.
   Re-engagement / notifications — NotificationScheduler.swift, ReEngagementService.swift, FCMService.swift.
   Error states — ConfigurationErrorView, RateLimitErrorView with credit-aware refresh.
7. Infrastructure (CHANGELOG "Changed")
   AppLogger migration — print() removed across 64 files / 463 occurrences, replaced with os.Logger-backed Logger.swift, categorized for Console.app filtering.
   Localization — 47-language Localizable.xcstrings, LocalizationKeys.swift as source of truth, NumberFormats for pure numeric formats, monetization-localization gate (Python validator + Run Script phase).
   Multi-platform targets: iOS (FindMyBook/), macOS (FindMyBookMac/), tvOS (FindMyBookTV/), visionOS (FindMyBookVision/), watchOS (FindMyBookWatch/) — each with its own tests/UI tests.
8. What's [Unreleased] right now
   The current uncommitted work in CHANGELOG centers on three themes:

Purchase handler v2 cleanup — eliminating side-effect dependencies and dead code paths in credit/subscription purchases.
Subscription UX correctness — accurate tier label + quota disclosure in the profile card.
App Store readiness — privacy manifest fixes (would have been hard rejections at binary validation), AdMob/ATT disclosure, MiraiFeedback support surface, plus [0.1.0] — 2026-03-23 already cut as the initial release.
Net: the repo is past initial release and is now in a hardening phase — fixing monetization correctness, privacy manifests, and adding a proper in-app support/roadmap channel before broader rollout.

Path: /Users/mirai/MiraiDevsWork/iOSProjects/MiraiDevs/FindMyBook/Docs
