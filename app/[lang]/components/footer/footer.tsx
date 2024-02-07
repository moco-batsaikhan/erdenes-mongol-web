import Link from 'next/link'
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import './footer.css'
import '../../main-styles/color-styles.css'
import '../../main-styles/style.css'

export default async function Footer({ lang }: { lang: Locale }) {
  const { navigation } = await getDictionary(lang)

  return (
    <footer id="footer" className="footer footer-1 footer-bg-img" >
    <div className="footer-widgets">
      <div className="footer-middle-wrap">
        <div className="color-overlay"></div>
        <div className="container">
          <div className="row">
            <div className="col-lg-4 widget text-widget">
              <div className="widget-title">
                <h3 className="title typo-white">About Zegen</h3>
              </div>
              <div className="widget-text margin-bottom-30">
                <p>Zegen Church WordPress Theme is professionally designed for non-profit church, modern church, prayer group, Christian, charity, non-profit organization. Grab it soon!</p>
              </div>
              <div className="social-icons">
                <a href="#" className="social-fb"><span className="ti-facebook"></span></a>
                <a href="#" className="social-twitter"><span className="ti-twitter"></span></a>
                <a href="#" className="social-instagram"><span className="ti-instagram"></span></a>
                <a href="#" className="social-pinterest"><span className="ti-pinterest"></span></a>
                <a href="#" className="social-youtube"><span className="ti-youtube"></span></a>
            </div>
            </div>
            <div className="col-lg-2 widget text-widget">
              <div className="widget-title">
                <h3 className="title typo-white">Quick Links</h3>
              </div>
              <div className="menu-quick-links">
                <ul className="menu">
                  <li className="menu-item"><Link href={`/${lang}`}>Home</Link></li>
                  <li className="menu-item"><Link href={`/${lang}`}>Home</Link></li>
                  <li className="menu-item"><Link href={`/${lang}`}>Home</Link></li>
                  <li className="menu-item"><Link href={`/${lang}`}>Home</Link></li>
                  <li className="menu-item"><Link href={`/${lang}`}>Home</Link></li>
                </ul>
              </div>
            </div>
            <div className="col-lg-6 widget contact-info-widget">
              <div className="widget-title">
                <h3 className="title typo-white">Newsletter</h3>
              </div>
              <p>Sign up for our weekly newsletter to stay updated on all news and events at Zegen Church. Email updates on new product Announcements, Gift Ideas, Special Promotions and More.</p>
              <div className="mailchimp-widget-wrap">
                <form id="subscribe-form-1" className="subscribe-form" action="inc/function.php">
                  <div className="input-group add-on">
                    <input type="text" className="form-control" name="mcemail" autoComplete="off" id="mcemail-1" placeholder="Email Address" />
                    <div className="input-group-btn">
                      <button className="subscribe-btn" type="submit">Sign Up</button>
                    </div>
                  </div>
                  <p className="subscribe-status-msg hide"></p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="footer-copyright">
            <div className="footer-bottom-wrap pad-tb-20 typo-white">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <ul className="footer-bottom-items float-left">
                                <li className="nav-item">
                                    <div className="nav-item-inner">
                                        Copyrights  © 2022 <a href="index.html">Zegen</a>. Designed by <a href="http://zozothemes.com/">Zozothemes</a><span className="heart-color">♥</span>
                                    </div>
                                </li>
                            </ul>
                            <ul className="footer-bottom-items footer-menu float-right">
                                <li className="nav-item">               
                                    <a href="#">Privacy</a>
                                </li>
								                <li className="nav-item">               
                                    <a href="#">Sermons</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </footer>
  )
}