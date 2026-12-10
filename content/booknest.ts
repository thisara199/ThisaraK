export const booknest = {
  slug: "home-library",
  name: "BookNest — Home library",
  category: "Product engineering" as const,
  kind: "android" as const,
  subtitle: "A place for every good book.",
  description:
    "An early-access Android app for organizing your personal library, scanning ISBNs and tracking books you lend. Version 1.1 adds online book lookup.",
  tags: ["Android", "Personal library", "ISBN scanning", "Lending tracker"],
  status:
    "Working Android app, released as an early-access APK. Version 1.1 adds ISBN scanning and online book lookup.",
  download: "/downloads/BookNest-1.1.0-early-access.apk",
  problem:
    "A home book collection can become difficult to manage: which books do I own, where did I put them, and who borrowed a copy?\n\nBookNest brings the collection into one place, helping users organize their shelves, track reading progress, and keep a record of books they lend.",
  role: "I defined the product requirements and guided the feature priorities and visual direction. I used AI-assisted development to implement and test the Android application.\n\nThe project progressed from a new Git repository to a downloadable Android build. Source code is maintained in a private GitHub repository, with early-access APKs distributed through a separate public repository.",
  constraints:
    "The app needed to remain simple, work without an account, and store the collection on the phone.\n\nManual entry and collection management work offline. ISBN lookup requires an internet connection, and camera permission is requested when scanning. Updates must preserve existing books and lending history.\n\nThe current release supports Android 8.0 and newer. An iPhone version has not been implemented.",
  implementation: "BookNest uses Kotlin, Jetpack Compose, MVVM, and Room.",
  features: [
    "Book details, cover photos, categories, shelf locations, ratings, and notes.",
    "Search by title, author, or ISBN, with reading-status and availability filters.",
    "Collection counts for total books, books at home, and books lent out.",
    "Borrower records, optional return dates, and lending history.",
    "Local return reminders using WorkManager.",
    "JSON backup and restore, including cover photos.",
    "ISBN barcode scanning with ZXing and metadata lookup through Open Library.",
  ],
  implementationNote:
    "Lookup results are reviewed before being applied. ISBN-10 and ISBN-13 values are normalized for duplicate detection, while separate physical copies remain supported.",
  tradeoffs:
    "Local storage keeps everyday use offline and avoids account setup. It also means users need backups when changing phones; cloud synchronization is not included.\n\nOptional online lookup reduces typing, but metadata can be incomplete or describe another edition. Users can edit the suggested details or continue manually.\n\nOne record per physical copy makes lending accurate. The app prevents a copy from having two active loans and asks before adding another copy with the same ISBN.\n\nDaily reminders use Android’s background scheduling, so delivery can be delayed by battery restrictions.",
  testing:
    "Version 1.1 passed 22 unit tests and 10 Android tests, with no Android lint errors.\n\nChecks covered ISBN validation, barcode decoding, lookup-response matching, manual entry, duplicate confirmation, lending rules, backups, and database migration.\n\nAn installation test confirmed that a book saved in version 1.0 remained after updating to 1.1. A live lookup retrieved book details and saved a cover locally. Camera-permission denial and the scanner screen were checked on an emulator; physical-camera scanning still needs real-device feedback.",
  outcomes:
    "BookNest is available as a working early-access Android app. Version 1.1 can install over version 1.0 using the same signing certificate, preserving existing collection data.\n\nThe release demonstrates the implemented features and tested upgrade path. User adoption, long-term reliability, and business impact have not yet been measured.",
};
