import { Link } from 'react-router-dom';

export default function TermsPage() {
  return (
    <div className="terms-page">
      <div className="terms-inner">
        <nav className="terms-breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <span>Terms &amp; Conditions</span>
        </nav>
        <h1>Terms &amp; Conditions</h1>
        <p className="terms-updated">Last updated: 30 December 2026</p>

        <h2>1. About these terms</h2>
        <p>
          This website is run by Imran Super Mart, 21-Z-SSR Block Z, Madina Town, Faisalabad. In these terms,
          “we” means the shop and “you” means the customer. By placing an order, you agree to these terms.
        </p>

        <h2>2. Placing an order</h2>
        <p>
          Please give your correct name, mobile number and full address. Your order is a request to buy. It is
          accepted when we confirm it with you or send it out for delivery.
        </p>
        <p>
          We may decline an order if an item is unavailable, we cannot deliver to the address, or we cannot reach
          you by phone.
        </p>

        <h2>3. Prices</h2>
        <p>
          All prices are in Pakistani rupees. Prices change often, and you pay the price shown when you place
          your order.
        </p>
        <p>
          If a price on the website was clearly a mistake, we will contact you before sending the order. You can
          then accept the correct price or cancel at no cost.
        </p>

        <h2>4. Products and photos</h2>
        <p>
          Photos are a guide. Packaging, colour and design can change, and loose items such as rice, daal and
          spices may look different from the picture. Please check the label for ingredients, allergies and
          expiry date before use.
        </p>
        <p>
          If an item is unavailable, we will ask you before sending a replacement. You will not be charged for an
          item we do not deliver.
        </p>

        <h2>5. Delivery</h2>
        <p>
          We deliver all over Pakistan. In Faisalabad, delivery costs Rs 150 and is free on orders of Rs 2,500 or
          more. The charge is shown at checkout before you place your order.
        </p>
        <p>
          For other cities, the delivery charge depends on the city. We will call you to confirm the charge and
          the delivery time before we send your order. If you do not agree, you can cancel at no cost.
        </p>
        <p>
          Orders in Faisalabad usually arrive within 2 days. Delivery times are estimates, because weather,
          traffic or strikes can cause delays. We will call you if your order is running late.
        </p>
        <p>Please make sure someone is there to receive the order and pay for it.</p>

        <h2>6. Payment</h2>
        <p>
          Payment is by cash on delivery. Please check your items when they arrive and ask for your receipt.
        </p>

        <h2 id="returns">7. Cancellations, returns and refunds</h2>
        <p>
          You can cancel free of charge at any time before your order leaves the shop. Call us with your order
          number.
        </p>
        <p>
          <strong>Frozen items and electronic items cannot be returned, exchanged or refunded.</strong>
        </p>
        <p>
          For all other items, if something is wrong, damaged, expired or missing, contact us within 3 days of
          delivery. For chilled food, contact us on the same day. Please keep the item, its packaging and the
          receipt, and send a photo if you can.
        </p>
        <p>
          Once we have checked the problem, you can choose a replacement or your money back. Refunds are paid in
          cash within 7 days, and we do not charge you for collecting a faulty or wrong item.
        </p>
        <p>We cannot take back items because you changed your mind after accepting the order.</p>

        <h2>8. Your information</h2>
        <p>
          We use your name, phone number and address to process and deliver your order and to contact you about
          it. We do not sell your information.
        </p>

        <h2>9. Using this website</h2>
        <p>
          Please do not place fake orders, use someone else’s details without permission, or try to damage the
          website. Brand names and logos belong to their owners.
        </p>

        <h2>10. Your legal rights</h2>
        <p>
          Nothing in these terms takes away your rights under Pakistani law, including the Punjab Consumer
          Protection Act 2005. These terms follow the laws of Pakistan, and disputes go to the courts and
          consumer court in Faisalabad.
        </p>

        <h2>11. Changes to these terms</h2>
        <p>
          We may update these terms, and the latest version will always be on this page. The version online when
          you place your order applies to that order.
        </p>

        <h2>12. Contact us</h2>
        <p>
          Phone: <a href="tel:+923227979588">+92 322 7979588</a><br />
          Email: <a href="mailto:imransuperstore4@gmail.com">imransuperstore4@gmail.com</a><br />
          Shop: 21-Z-SSR Block Z, Madina Town, Faisalabad
        </p>
      </div>

      <style>{`
        .terms-page { background: #f5f5f5; padding: 24px 16px 48px; }
        .terms-inner {
          max-width: 820px;
          margin: 0 auto;
          background: #fff;
          border-radius: 10px;
          padding: 28px 32px 36px;
          color: #333;
          font-size: 15px;
          line-height: 1.7;
        }
        .terms-breadcrumb { display: flex; gap: 8px; font-size: 13px; color: #888; margin-bottom: 16px; }
        .terms-inner a { color: #CC0000; overflow-wrap: anywhere; }
        .terms-inner h1 { font-size: 28px; line-height: 1.25; color: #1A1A1A; }
        .terms-updated { font-size: 13px; color: #666; margin-top: 4px; }
        .terms-inner h2 { font-size: 18px; color: #1A1A1A; margin: 26px 0 6px; }
        .terms-inner h2[id] { scroll-margin-top: 90px; }
        .terms-inner h2 ~ p + p { margin-top: 10px; }
        @media (max-width: 600px) {
          .terms-inner { padding: 20px 18px 28px; }
          .terms-inner h1 { font-size: 24px; }
        }
      `}</style>
    </div>
  );
}
