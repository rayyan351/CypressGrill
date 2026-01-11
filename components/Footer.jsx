export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-inner">

        {/* Brand */}
        <div className="footer-brand">
          <h3>Cypress Grill</h3>
          <p>
            4404 West William Cannon Ste L<br />
            Austin, Texas 78749<br />
            512.358.7474<br />
            feedback@cypressgrill.net
          </p>
        </div>

        {/* Hours */}
        <div className="footer-block">
          <h4>Hours</h4>
          <p>
            Monday – Friday<br />
            11:00am – 10:00pm
          </p>
          <p>
            Saturday & Sunday<br />
            8:30am – 10:00pm
          </p>
        </div>

        {/* Links */}
        <div className="footer-block">
          <h4>Explore</h4>
          <a href="https://order.toasttab.com/online/cypress-grill">Order Online</a>
          <a href="https://www.doordash.com/store/cypress-grill-austin-36208567/81888968/">DoorDash Delivery</a>
          <a href="https://order.toasttab.com/egiftcards/cypress-grill">Buy Gift Card</a>
          <a href="https://www.toasttab.com/cypress-grill/findcard">Check Gift Card Balance</a>
          <a href="https://www.toasttab.com/cypress-grill/rewardsLookup">Check Loyalty Points</a>
          <a href="https://www.toasttab.com/cypress-grill/rewardsSignup">Signup for Loyalty Club</a>
        </div>




      </div>

      <div className="footer-bottom">
        <span>© Cypress Grill 2026</span>
        <span>Website by Muhammad Rayyan</span>
      </div>

    </footer>
  );
}
