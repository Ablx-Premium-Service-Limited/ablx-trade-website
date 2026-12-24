<template>
<RichServicePage :page="page" badge="Bill payments" hero-image="/images/home/design/design-bills-woman.jpg" hero-alt="Customer paying household bills on a smartphone" :features="features" />
</template>

<script setup>
const page = {
  h1: 'Pay Bills and Buy Airtime or Data with ABLX Trade',
  intro: 'Manage selected everyday payments from one place with ABLX Trade. Depending on your country and account, available services may include airtime, mobile data, electricity and TV subscriptions.',
  sections: [
    {
      heading: 'Payment services available',
      text: 'The services and providers available to you are shown in the app. Check the list before making a payment, as coverage may vary by country, provider and account.',
    },
    {
      heading: 'How to make a bill payment',
      ordered: [
        'Open ABLX Trade and sign in.',
        'Choose the relevant bill-payment category.',
        'Select the provider and enter the required account, meter, decoder or phone details.',
        'Review the details and the amount carefully.',
        'Confirm the payment and check the transaction status in your account.',
      ],
    },
    {
      heading: 'Check your details before paying',
      text: 'A wrong meter number, decoder number or phone number can cause a payment to go to the wrong account. Review all details before confirming. If a payment is pending or unsuccessful, check the transaction status and contact support through the official channels.',
    },
  ],
  faqs: [
    {
      question: 'What bills can I pay with ABLX Trade?',
      answer: 'Available categories may include electricity, TV subscriptions, airtime and mobile data. Open the app to see the providers and services currently available to your account.',
    },
    {
      question: 'Can I buy airtime or data on ABLX Trade?',
      answer: 'If airtime or data services are available for your account, select the relevant category in the app, choose the provider and follow the payment instructions.',
    },
    {
      question: 'What should I do if a bill payment is pending?',
      answer: 'Check the transaction status in your account first. If the payment stays pending or you need help, contact ABLX Trade support through the official channels and give the transaction reference.',
    },
    {
      question: 'How do I avoid entering incorrect payment details?',
      answer: 'Check the phone number, meter number, decoder number or other account reference carefully before confirming the payment.',
    },
  ],
  closingHeading: 'Make your next payment',
  closingText: 'Open ABLX Trade and check the bill-payment services available to you.',
  related: [
    { label: 'Sell gift cards', href: '/sell-gift-cards' },
    { label: 'Crypto trading', href: '/crypto-trading' },
    { label: 'Naira to Kenyan shilling conversion', href: '/naira-to-kenya-shilling' },
  ],
}

const features = [
  { title: 'Fast payments', description: 'Pay bills quickly from your ABLX Trade balance.', icon: 'fas fa-bolt' },
  { title: 'Clear details', description: 'Review provider and amount before confirming.', icon: 'fas fa-eye' },
  { title: 'Supported providers', description: 'Coverage and options shown in the app.', icon: 'fas fa-list' },
]

usePageSeo({
  title: 'Pay Bills Online with ABLX Trade',
  description: 'Use ABLX Trade to access available bill-payment services, including airtime, data, electricity and TV subscriptions where supported.',
  path: '/bill-payments',
  image: '/og/bills.jpg',
  imageAlt: 'Pay bills online with ABLX Trade',
})
</script>
