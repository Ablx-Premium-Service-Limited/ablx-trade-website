<template>
  <ServicePage :page="page" />
</template>

<script setup>
const page = {
  h1: 'Convert Between Naira and Kenyan Shillings with ABLX Trade',
  intro: 'Need to work with naira and Kenyan shillings? ABLX Trade provides NGN and KES conversion as one of its currency routes for eligible customers. Check the route available to your account and review the rate and any fee shown before confirming.',
  sections: [
    {
      heading: 'NGN and KES conversion options',
      text: 'The conversion routes and availability shown in ABLX Trade may depend on your account and location. Open the app to check the currencies and transaction options currently available to you.',
    },
    {
      heading: 'How to check a conversion',
      ordered: [
        'Open ABLX Trade and sign in.',
        'Choose the NGN/KES conversion option available to your account.',
        'Enter the amount and select the conversion direction.',
        'Review the rate, fees and the amount to be received.',
        'Confirm only after checking the transaction details.',
      ],
    },
    {
      heading: 'Before confirming',
      bullets: [
        'Check that you selected the correct direction: NGN to KES or KES to NGN.',
        'Review the rate and any fee shown before you confirm.',
        'Check the destination or receiving account details carefully.',
        'Use the in-app transaction history to follow the status of the transaction.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Can I convert naira to Kenyan shillings?',
      answer: 'Eligible customers can check the NGN-to-KES option in ABLX Trade. The app shows the route and details available to your account.',
    },
    {
      question: 'Can I convert Kenyan shillings to naira?',
      answer: 'Check the KES-to-NGN option in the app to see whether it is currently available to your account.',
    },
    {
      question: 'Where can I see the exchange rate?',
      answer: 'Enter the amount and review the rate and transaction details shown in the app before confirming.',
    },
    {
      question: 'Are there fees for NGN/KES conversion?',
      answer: 'Any fee is shown in the app as part of the transaction details. Review it before confirming.',
    },
  ],
  closingHeading: 'Check the available conversion route',
  closingText: 'Open ABLX Trade to see the NGN and KES options currently available to you.',
  related: [
    { label: 'Sell gift cards', href: '/sell-gift-cards' },
    { label: 'Crypto trading', href: '/crypto-trading' },
    { label: 'Bill payments', href: '/bill-payments' },
  ],
}

usePageSeo({
  title: 'Naira to Kenyan Shilling Conversion | ABLX Trade',
  description: 'Check available NGN and KES conversion options on ABLX Trade. Review the rate, fees and transaction details in the app before confirming.',
  path: '/naira-to-kenya-shilling',
  image: '/og/conversion.jpg',
  imageAlt: 'Naira to Kenyan shilling conversion on ABLX Trade',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Naira to Kenyan shilling conversion', path: '/naira-to-kenya-shilling' },
  ],
})
</script>
