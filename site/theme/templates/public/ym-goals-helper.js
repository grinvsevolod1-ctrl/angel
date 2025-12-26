/**
 * Yandex.Metrika Goals Helper
 * Helper functions for tracking conversions across both counters
 * Счетчики: 98548014, 105908299
 */

// Declare ym variable to avoid lint errors
let ym

window.ymGoal = (goalName, params) => {
  if (typeof ym !== "undefined") {
    try {
      // Send to both counters
      if (params) {
        ym(98548014, "reachGoal", goalName, params)
        ym(105908299, "reachGoal", goalName, params)
      } else {
        ym(98548014, "reachGoal", goalName)
        ym(105908299, "reachGoal", goalName)
      }
      console.log("[YM] Goal reached:", goalName, params || "")
    } catch (e) {
      console.error("[YM] Error tracking goal:", e)
    }
  } else {
    console.warn("[YM] Yandex.Metrika not loaded")
  }
}

// Track e-commerce events to both counters
window.ymEcommerce = (action, data) => {
  if (typeof ym !== "undefined") {
    try {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({
        ecommerce: data,
      })
      console.log("[YM] E-commerce event:", action, data)
    } catch (e) {
      console.error("[YM] Error tracking e-commerce:", e)
    }
  }
}

// Get Yandex.Metrika client ID
window.getYmClientId = () => {
  if (typeof ym !== "undefined") {
    try {
      return ym.getClientID(98548014)
    } catch (e) {
      console.error("[YM] Error getting client ID:", e)
    }
  }
  return document.cookie.match(/_ym_uid=(\d+)/)?.[1] || null
}

// Track donation amount selection
window.ymTrackDonationAmount = (amount) => {
  window.ymGoal("donation_amount_selected", { value: amount })

  window.ymEcommerce("detail", {
    detail: {
      products: [
        {
          name: "Пожертвование",
          price: amount,
          brand: "Ваш Ангел Хранитель",
          category: "Donations",
        },
      ],
    },
  })
}

// Track payment method selection
window.ymTrackPaymentMethod = (method) => {
  window.ymGoal("payment_method_selected", { method: method })
}

// Track form field interactions
window.ymTrackFormField = (fieldName) => {
  window.ymGoal("form_field_" + fieldName)
}

document.addEventListener("DOMContentLoaded", () => {
  // Goal: JS donation (ID contains: donation) - 496516680
  const donationElements = document.querySelectorAll('[id*="donation"]')
  donationElements.forEach((el) => {
    el.addEventListener("click", () => window.ymGoal("donation"))
  })

  // Goal: JS pay (ID contains: pay) - 496516703
  const payElements = document.querySelectorAll('[id*="pay"]')
  payElements.forEach((el) => {
    el.addEventListener("click", () => window.ymGoal("pay"))
  })

  // Goal: JS совершил платёж (ID: payform) - 496187250
  const payformElement = document.getElementById("payform")
  if (payformElement) {
    payformElement.addEventListener("submit", () => window.ymGoal("payform"))
  }

  // Goal: JS страница "Спасибо" (ID: thank-you) - 496186867
  const thankYouElement = document.getElementById("thank-you")
  if (thankYouElement) {
    window.ymGoal("thank-you")
  }

  // Goal: [MP] страница "Спасибо" (ID: mpThanksPage) - 497760397
  const mpThanksElement = document.getElementById("mpThanksPage")
  if (mpThanksElement) {
    window.ymGoal("mpThanksPage")
  }
})
