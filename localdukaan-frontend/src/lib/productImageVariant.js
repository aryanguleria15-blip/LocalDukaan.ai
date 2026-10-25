const imageFilters = [
  "saturate(1.03) contrast(1.02)",
  "saturate(1.13) contrast(1.03) brightness(1.015)",
  "saturate(0.96) contrast(1.07) brightness(1.02)",
  "saturate(1.08) contrast(1.01) brightness(0.99)",
  "saturate(1.01) contrast(1.08) brightness(1.025)",
];

export const getProductImageVariantStyle = (variant = 0) => ({
  filter: imageFilters[variant % imageFilters.length],
});
