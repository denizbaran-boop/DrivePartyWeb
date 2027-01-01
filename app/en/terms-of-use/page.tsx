import LegalPage from "@/components/legal/LegalPage";
import { legalMetadata } from "@/components/legal/legalMetadata";

export const metadata = legalMetadata({
  title: "Terms of Use",
  description: "The terms that apply when you use the Drive Party app and website.",
  path: "/en/terms-of-use",
  lang: "en",
  languages: { tr: "/terms-of-use", en: "/en/terms-of-use" },
});

// The English version of app/terms-of-use/page.tsx: change both together.
export default function TermsOfUsePageEnglish() {
  return (
    <LegalPage
      lang="en"
      title="Terms of Use"
      updatedAt="1 January 2027"
      translation={{ label: "Türkçe", href: "/terms-of-use" }}
      intro="The terms that apply when you use the Drive Party app and website."
      sections={[
        {
          title: "These terms",
          body: "Drive Party (called DriveParty in the app) is provided by Deniz Baran. Address: Caferağa Mah. General Asım Gündüz Cad. No: 62, Bahariye Plaza, Daire 5, 34000 Kadıköy/İstanbul, Türkiye. Email: [contact@dblabs.site](mailto:contact@dblabs.site). By creating an account or using the app, you accept these terms. [Apple’s standard licence agreement](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) also applies to the app; these terms apply in addition to it. Neither limits your rights as a consumer under the law. You must be at least 13 years old to use Drive Party, and at least 15 in Türkiye; if the law in the country you are in sets a higher age, that age applies.",
        },
        {
          title: "What Drive Party offers",
          body: "Drive Party is an app for iPhone and also works in CarPlay. Until it is available in the App Store, only testers we invite can use the app, through Apple’s TestFlight app; purchases made in the test version are not charged. It offers drive groups (called a “party” in the app), live location and trip sharing, trip recording, fuel tracking and the Road Feed. Downloading the app and creating an account are free; some features need Drive Party Pro, described below. Some features work only in certain countries; current fuel prices and fuel advance alerts, for example, are for Türkiye. Fuel and electricity use, range, costs and arrival times are estimates; abroad, costs are also calculated with prices in Türkiye. Map, traffic, speed limit, weather, station and fuel price information comes from other sources, and road reports come from other users; they can be incomplete, late or wrong. If no speed limit is recorded for a road, the app may estimate the limit in Türkiye from the type of road, or show none; the estimate uses the limits for cars, and the limit for motorcycles and other vehicles can be lower. Fuel advance alerts are expectations from news sources; the amount and the date can change.",
        },
        {
          title: "Safe use",
          body: "Drive Party is designed to make driving together easier to coordinate. You are responsible for following all local traffic rules, driving carefully and using the app only when it is safe. Do not handle your phone while driving; set things up before you leave or once you have stopped in a safe place. The signs on the road always come before the route, speed limit and warnings you see in the app.",
        },
        {
          title: "Crash detection and emergency alert",
          body: "Crash detection and the emergency alert only send a notification to your friends. They do not call the emergency services and do not replace them; if you need help, call 112 or the emergency number of the country you are in. Crash detection is off until you turn it on; when a crash is detected and you do not cancel the 15-second countdown, all your friends get a notification with your name, and it does not contain your location. Crash detection works only while the app is following your drive (trip recording, navigation, a group drive, or while the app is open); it does not work if you close the app in the app switcher. Crash detection can miss a crash or react when there was none. We cannot guarantee that every crash is noticed or that the alert reaches your friends.",
        },
        {
          title: "Group and location features",
          body: "Live location, group invitations, group codes and live trip links are there so that you can share your drives and trips with others. Your live location is shown to the members of the group during an active group drive and, if you turn it on, to your friends and to the people you share a trip live with. The [Privacy Policy](/privacy-policy) (in Turkish) describes who sees what. Following others without their permission, harassing them or putting their safety at risk is not allowed.",
        },
        {
          title: "Posts and messages",
          body: [
            "You are responsible for what you share in the Road Feed, on your profile, in group names, in messages, in voice chat and in road reports. We do not tolerate objectionable content or abusive users. The following are not allowed: harassment and insults, violence and threats, hate speech, sexual content, sharing someone’s private images without their permission, spam and advertising, content that violates other people’s rights, road reports you know to be false, and posts that encourage speeding or dangerous driving.",
            "You can report a post, a message or a profile in the app, and you can block a person. For anything you cannot report in the app, write to [contact@dblabs.site](mailto:contact@dblabs.site). Posts, name changes and group names that contain certain offensive words are refused. A post that several people report can be hidden until we have looked at it.",
            "We review reports, remove content that breaks these rules and close the accounts of people who break them.",
            "What you share stays yours; so that the app can work, you allow us to store it and to show and pass it on to the people described in the Privacy Policy. If a car post that you shared with “All” is chosen as “Vehicle of the Month”, it is shown to all users with your name and your profile picture for a month, unless the post is deleted or hidden.",
            "In the current version of the app you can delete your own Road Feed post for as long as it is shown in the feed. Before your first post, that version shows you a short summary of the rules and asks you to accept these terms.",
          ].join("\n\n"),
        },
        {
          title: "Drive Party Pro",
          body: [
            "Drive Party Pro is an auto-renewing subscription that you buy in the App Store for one month or one year. Pro unlocks: voice chat in a drive group, messages with friends, the emergency alert and crash detection, your car in 3D on the map, fuel advance alerts in Türkiye and a choice of widget backgrounds. To exchange messages or hear each other in the voice chat, the other person needs Pro too.",
            "The price is the one the App Store shows you when you buy; price and currency can differ by country. You see the price you will pay on the Pro page and on Apple’s confirmation screen before you buy. Payment is charged to your Apple Account when you confirm the purchase or, if you have a free trial, when the trial ends. If the App Store offers you a free trial, the Pro page says how many days it lasts; the paid subscription starts unless you cancel at least 24 hours before the trial ends.",
            "The subscription renews by itself for the same length and is charged again unless you cancel at least 24 hours before the period ends. You manage and cancel it in the app under “Account” with “Manage Subscription”, or on your iPhone under Settings, your name, Subscriptions. After you cancel, Pro stays on until the end of the trial or of the period you paid for; if Apple refunds you, it ends at once. Deleting your Drive Party account, our closing it or removing the app from your phone does not cancel the subscription; you cancel it yourself in the way described above.",
            "On another iPhone with the same Apple Account and the same Drive Party account you can turn Pro on with “Restore Purchases” on the Pro page. Pro belongs to the Drive Party account you were signed in to when you bought it; with another or a new Drive Party account, some Pro features do not work.",
            "You ask [Apple](https://reportaproblem.apple.com) for a refund; Apple’s rules apply to refunds and price changes. Where the law gives you more rights on renewal, cancellation, withdrawal or refunds, the law applies.",
          ].join("\n\n"),
        },
        {
          title: "Deleting your account",
          body: "You can delete your account at any time in the app with “Delete Account” at the bottom of “Account”, which opens from the profile button at the top of Home. The [Privacy Policy](/privacy-policy) (in Turkish) describes what is deleted.",
        },
        {
          title: "External fuel calculator",
          body: "The fuel calculator link on the website is an external tool and opens on yolculukmaliyetim.com. Drive Party does not guarantee that this external tool is accurate or available, or what it contains.",
        },
        {
          title: "Changes",
          body: "As the product develops, its features and these terms can be updated. We aim to tell you about important changes a reasonable time in advance. If the Turkish and English texts differ, the Turkish text applies.",
        },
      ]}
    />
  );
}
