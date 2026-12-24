export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "Is WailBrew free?",
    answer:
      "Yes. WailBrew is completely free and open source under the MIT license. There are no paid tiers or subscriptions.",
  },
  {
    question: "Do I still need Homebrew installed?",
    answer:
      "Yes. WailBrew is a graphical front-end for Homebrew, so brew must be installed first (see brew.sh). WailBrew detects the brew path for your Mac's architecture automatically.",
  },
  {
    question: "Does it work on Apple Silicon (M1, M2, M3, M4)?",
    answer: "Yes. WailBrew is a universal app that runs natively on both Apple Silicon and Intel Macs.",
  },
  {
    question: "Which macOS versions are supported?",
    answer: "WailBrew runs on macOS 13 (Ventura) and later.",
  },
  {
    question: "How is WailBrew different from Cakebrew?",
    answer:
      "Both provide a graphical interface for Homebrew. Cakebrew focuses on formula management; WailBrew also includes casks, services, diagnostics and package discovery. Both projects offer localized interfaces.",
  },
  {
    question: "Is it safe to manage packages with WailBrew?",
    answer:
      "WailBrew doesn't reinvent anything – it runs the official brew command line tool for every action. Session logging shows exactly which commands were executed, and the app is signed and notarized by Apple.",
  },
  {
    question: "Can I back up or restore my Homebrew setup?",
    answer:
      "WailBrew supports Brewfile export and import with a preview and confirmation. You can also create named or timestamped snapshots of your setup.",
  },
  {
    question: "Does WailBrew send my data over the network?",
    answer:
      "Homebrew operations and optional features such as security scans can contact external services. Settings, favorites, snapshots and session logs remain local; the Report a Bug action opens GitHub with diagnostic information in the URL.",
  },
  {
    question: "What happens to my settings when I upgrade to WailBrew 1.0?",
    answer:
      "Version 1.0 is being prepared. On a normal upgrade using the same application identity, existing settings, favorites, preferences and the selected configuration location are intended to remain in place. Existing timestamped Brewfile snapshots remain readable. Back up your configuration and snapshots before upgrading; downgrading may not preserve newer settings.",
  },
  {
    question: "How do I uninstall WailBrew?",
    answer:
      "Run brew uninstall --cask wailbrew in your terminal, or drag WailBrew from your Applications folder to the Trash if you installed it from the direct download.",
  },
];
