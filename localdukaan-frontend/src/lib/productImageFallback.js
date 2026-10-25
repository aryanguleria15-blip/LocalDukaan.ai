export const productImageFallback = (category = "Local product") =>
  `data:image/svg+xml,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="675" viewBox="0 0 900 675">
      <rect width="900" height="675" fill="#f1efea"/>
      <path d="M315 375h270" stroke="#e8590c" stroke-width="16" stroke-linecap="round"/>
      <circle cx="450" cy="270" r="74" fill="#f7941d" opacity=".22"/>
      <text x="450" y="470" text-anchor="middle" fill="#6b6e76" font-family="Arial, sans-serif" font-size="32">${category}</text>
    </svg>
  `)}`;
