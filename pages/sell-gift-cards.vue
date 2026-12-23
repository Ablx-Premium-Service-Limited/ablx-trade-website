<template>
  <ServicePage :page="page" />
</template>

<script setup>
const page = {
  h1: 'Sell Gift Cards with ABLX Trade',
  intro: 'Have a gift card you no longer need? ABLX Trade gives customers a way to submit supported gift cards through the platform and review the available rate before placing a trade. The cards and options available to you are shown in the app.',
  sections: [
    {
      heading: 'Gift cards available for trading',
      text: 'The gift cards available for trade can change. Sign in to ABLX Trade and check the current list before submitting a card. The app shows the options available for your account and the rate shown for the trade.',
    },
    {
      heading: 'How to submit a gift card',
      ordered: [
        'Open ABLX Trade and sign in or create an account.',
        'Go to the gift card section and choose a card from the available list.',
        'Enter the requested card information and follow the submission instructions.',
        'Review the trade details and submit. Follow the in-app status and payment instructions.',
      ],
    },
    {
      heading: 'What to check before submitting',
      bullets: [
        'Confirm that the card type and region match the options shown in the app.',
        'Enter the card details carefully and follow the submission requirements.',
        'Review the rate and the settlement details shown before confirming.',
        'Use ABLX Trade’s official support channels if you need help with a pending or rejected submission.',
      ],
    },
  ],
  faqs: [
    {
      question: 'How can I sell a gift card with ABLX Trade?',
      answer: 'Open ABLX Trade, sign in, select the gift card option and check the list of supported cards. Follow the instructions in the app to submit your card and review the trade details before confirming.',
    },
    {
      question: 'Which gift cards can I sell?',
      answer: 'The supported list can change. Check the gift card section in the app for the card types and regions currently available to your account.',
    },
    {
      question: 'Where can I see the rate for my gift card?',
      answer: 'Check the rate shown in the app for the selected card before submitting the trade. Rates may vary by card type, region and other trade details.',
    },
    {
      question: 'How do I check the status of a gift card trade?',
      answer: 'Use the transaction or trade history in your ABLX Trade account to review the status. Contact support through the official channels if you need help.',
    },
  ],
  closingHeading: 'Ready to check your gift card options?',
  closingText: 'Open ABLX Trade to see the gift cards currently available and review the trade details before you submit.',
  related: [
    { label: 'Crypto trading', href: '/crypto-trading' },
    { label: 'Bill payments', href: '/bill-payments' },
    { label: 'Naira to Kenyan shilling conversion', href: '/naira-to-kenya-shilling' },
  ],
}

usePageSeo({
  title: 'Sell Gift Cards in Nigeria | ABLX Trade',
  description: 'Find out how to submit supported gift cards through ABLX Trade. Check available card types and current rates in the app.',
  path: '/sell-gift-cards',
  image: '/og/gift-cards.jpg',
  imageAlt: 'Sell gift cards with ABLX Trade',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Sell gift cards', path: '/sell-gift-cards' },
  ],
})
</script>
