import { useEffect, useState } from "react";
import { FaFacebookSquare } from "react-icons/fa";
import { BsInstagram } from "react-icons/bs";
import { HiArrowRight } from "react-icons/hi";
import MonirentLogo from "./assets/MoniRent-logo.png";
import MonisLogo from "./assets/monis-logo.svg";

const MONIS_URL =
  "https://www.monis.rent/locations/chiang-mai?utm_source=monirent&utm_medium=referral&utm_campaign=rebrand";
const REDIRECT_SECONDS = 10;

export default function MovedPage() {
  const [secondsLeft, setSecondsLeft] = useState(REDIRECT_SECONDS);
  const [autoRedirect, setAutoRedirect] = useState(true);

  useEffect(() => {
    document.title = "We've moved to Monis | Monitor Rental Chiang Mai";
  }, []);

  useEffect(() => {
    if (!autoRedirect) return;
    if (secondsLeft <= 0) {
      window.location.assign(MONIS_URL);
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [autoRedirect, secondsLeft]);

  return (
    <div className='moved-page'>
      <div className='moved-card'>
        <div className='moved-brands' aria-label='Monirent has moved to Monis'>
          <img src={MonirentLogo} alt='Monirent' className='moved-old-logo' />
          <HiArrowRight className='moved-arrow' aria-hidden='true' />
          <img src={MonisLogo} alt='Monis' className='moved-new-logo' />
        </div>

        <h1 className='moved-title'>We&apos;ve moved to Monis</h1>
        <p className='moved-subtitle'>
          We are no longer here. We’ve got a new home.
        </p>

        <a href={MONIS_URL} className='moved-cta'>
          Continue to Monis Chiang Mai
          <HiArrowRight aria-hidden='true' />
        </a>

        <p className='moved-countdown' aria-live='polite'>
          {autoRedirect ? (
            <>
              Redirecting in {secondsLeft}s…{" "}
              <button
                type='button'
                className='moved-stay-btn'
                onClick={() => setAutoRedirect(false)}
              >
                Stay on this page
              </button>
            </>
          ) : (
            "Automatic redirect cancelled."
          )}
        </p>

        <hr className='moved-divider' />

        <div className='moved-existing'>
          <p>
            For returns, deposits or any other questions about your rental,
            message us on Facebook or Instagram and we&apos;ll help you.
          </p>
          <div className='moved-socials'>
            <a
              href='https://www.facebook.com/rent.monitor.chinagmai.monirent'
              target='_blank'
              rel='noopener noreferrer'
            >
              <FaFacebookSquare aria-hidden='true' /> Facebook
            </a>
            <a
              href='https://www.instagram.com/monirent_cnx/'
              target='_blank'
              rel='noopener noreferrer'
            >
              <BsInstagram aria-hidden='true' /> Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
