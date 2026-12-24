<template>
<RichServicePage :page="page" badge="Crypto trading" hero-image="/images/home/design/design-crypto-woman.jpg" hero-alt="Customer checking crypto exchange rates on a phone" :features="features" />
</template>

<script setup>
const page = {
  h1: 'Buy and Sell Cryptocurrency on ABLX Trade',
  intro: 'ABLX Trade provides access to supported cryptocurrency buy and sell transactions through its app. You can review the available assets, transaction details and the rate shown for your account before confirming a trade.',
  sections: [
    {
      heading: 'Cryptocurrency transactions on ABLX Trade',
      text: 'The assets and transaction options available to you are shown in the app. Availability may depend on your account, location and the current services offered by ABLX Trade.',
    },
    {
      heading: 'How to buy or sell crypto',
      ordered: [
        'Open ABLX Trade and sign in.',
        'Choose the cryptocurrency transaction you want to make.',
        'Select the supported asset and enter the required amount.',
        'Review the rate, fees and transaction details shown in the app.',
        'Confirm only when the details are correct, then follow the transaction status in your account.',
      ],
    },
    {
      heading: 'Before you trade',
      bullets: [
        'Cryptocurrency values can change, and transactions may involve risk.',
        'Check the asset, network and destination details carefully before confirming any transfer.',
        'Review the rate and any fee shown in the app.',
        'Never share your password, verification code or wallet recovery information with anyone claiming to be support.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Which cryptocurrencies can I buy or sell?',
      answer: 'The supported assets are listed in the app. Check the current list in your account before starting a transaction.',
    },
    {
      question: 'Can I exchange one cryptocurrency directly for another?',
      answer: 'The transaction routes available on ABLX Trade are shown in the app. Do not assume that every crypto-to-crypto pair is supported. Check the options shown before you proceed.',
    },
    {
      question: 'Where can I see the exchange rate and fees?',
      answer: 'Review the rate and any fees shown in the app before confirming the transaction.',
    },
    {
      question: 'How do I track a crypto transaction?',
      answer: 'Check the transaction history and status in your ABLX Trade account. If a transaction needs attention, contact support through the official channels.',
    },
  ],
  closingHeading: 'Explore the available crypto options',
  closingText: 'Open ABLX Trade to see the cryptocurrencies and transaction routes currently available to your account.',
  related: [
    { label: 'Sell gift cards', href: '/sell-gift-cards' },
    { label: 'Bill payments', href: '/bill-payments' },
    { label: 'Naira to Kenyan shilling conversion', href: '/naira-to-kenya-shilling' },
  ],
}

const features = [
  { title: 'Transparent rates', description: 'Review rate and fees before confirming.', icon: 'fas fa-eye' },
  { title: 'Secure flow', description: 'Careful asset and network checks.', icon: 'fas fa-shield-alt' },
  { title: 'Multiple assets', description: 'Supported coins listed in the app.', icon: 'fas fa-coins' },
]

usePageSeo({
  title: 'Buy and Sell Cryptocurrency | ABLX Trade',
  description: 'Explore supported cryptocurrency buy and sell options on ABLX Trade. Review the available assets, rates and transaction details in the app.',
  path: '/crypto-trading',
  image: '/og/crypto.jpg',
  imageAlt: 'Buy and sell cryptocurrency on ABLX Trade',
})
</script>
