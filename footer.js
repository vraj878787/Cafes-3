class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background-color: #1A1A1A;
                    color: white;
                    padding: 4rem 2rem;
                }
                
                .footer-container {
                    max-width: 1200px;
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 2rem;
                }
                
                .footer-logo {
                    font-family: 'Cormorant Garamond', serif;
                    font-weight: 700;
                    font-size: 1.5rem;
                    color: #D4AF37;
                    margin-bottom: 1rem;
                    display: block;
                }
                
                .footer-about {
                    max-width: 300px;
                }
                
                .footer-about p {
                    color: rgba(255, 255, 255, 0.7);
                    line-height: 1.6;
                }
                
                .footer-links h3, .footer-contact h3 {
                    font-family: 'Cormorant Garamond', serif;
                    font-size: 1.25rem;
                    margin-bottom: 1.5rem;
                    color: #D4AF37;
                }
                
                .footer-links ul {
                    list-style: none;
                    padding: 0;
                }
                
                .footer-links li {
                    margin-bottom: 0.75rem;
                }
                
                .footer-links a {
                    color: rgba(255, 255, 255, 0.7);
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                
                .footer-links a:hover {
                    color: #D4AF37;
                }
                
                .footer-contact p {
                    color: rgba(255, 255, 255, 0.7);
                    margin-bottom: 1rem;
                    display: flex;
                    align-items: center;
                }
                
                .footer-contact i {
                    margin-right: 0.5rem;
                    color: #D4AF37;
                }
                
                .social-links {
                    display: flex;
                    gap: 1rem;
                    margin-top: 1.5rem;
                }
                
                .social-links a {
                    color: white;
                    background-color: rgba(255, 255, 255, 0.1);
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.3s ease;
                }
                
                .social-links a:hover {
                    background-color: #D4AF37;
                    transform: translateY(-3px);
                }
                
                .copyright {
                    text-align: center;
                    margin-top: 4rem;
                    padding-top: 1.5rem;
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                    color: rgba(255, 255, 255, 0.5);
                    font-size: 0.875rem;
                }
                
                @media (max-width: 768px) {
                    .footer-container {
                        grid-template-columns: 1fr;
                    }
                    
                    .footer-about {
                        max-width: 100%;
                    }
                }
            </style>
            <footer>
                <div class="footer-container">
                    <div class="footer-about">
                        <a href="/" class="footer-logo">Harry's Cafe</a>
                        <p>A family-run cafe known for homemade meals, freshly brewed tea, and a warm ambience in the heart of London since 1985.</p>
                        <div class="social-links">
                            <a href="#"><i data-feather="facebook"></i></a>
                            <a href="#"><i data-feather="instagram"></i></a>
                            <a href="#"><i data-feather="twitter"></i></a>
                        </div>
                    </div>
                    
                    <div class="footer-links">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="#">Home</a></li>
                            <li><a href="#menu">Menu</a></li>
                            <li><a href="#gallery">Gallery</a></li>
                            <li><a href="#reviews">Reviews</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>
                    
                    <div class="footer-contact">
                        <h3>Contact Us</h3>
                        <p><i data-feather="map-pin"></i> 123 Royal Avenue, London, UK</p>
                        <p><i data-feather="phone"></i> +44 20 1234 5678</p>
                        <p><i data-feather="mail"></i> hello@harryscafe.com</p>
                    </div>
                </div>
                
                <div class="copyright">
                    &copy; ${new Date().getFullYear()} Harry's Cafe & Tea Room. All rights reserved.
                </div>
            </footer>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);