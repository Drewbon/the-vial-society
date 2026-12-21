// Session acknowledgment for the storefront and checkout.
try {
  if (sessionStorage.getItem('vial-acknowledged') !== 'yes') location.replace('acknowledgment.html');
} catch { location.replace('acknowledgment.html'); }
