<script>
  import { page } from '$app/state'
</script>

<footer class="main-footer">

  <div class="wrap">

    <div class="col">
      <a href="/" class="logo" aria-label="home">
        <svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" x="0" y="0" version="1.1" viewBox="0 0 96 23"><style>.st0{fill:#ffb757}.st1{fill:#e4d8bf}</style><path d="M17.5 19.7c4.4-4.2 7.7-13.5 3.6-17.8l-.1-.1C16.7-2.3 7 1.1 3 5.7c-9.4 9.6 5.3 23.8 14.5 14" class="st0"/><path d="M32 3.7h2.6v14.2h4.3v2.4H32zM42.5 3.7h3.8c1.3 0 2.3.3 2.9.9s.9 1.6.9 2.9v1c0 1.7-.6 2.8-1.7 3.3.6.2 1.1.6 1.3 1.2.3.6.4 1.4.4 2.3v4c0 .3.1.6.2.9h-2.6c-.1-.3-.2-.5-.2-.8v-4.3c0-.8-.1-1.3-.4-1.6-.2-.3-.7-.4-1.3-.4h-.9v7.1h-2.6V3.7zm3.5 7.1c.5 0 .9-.1 1.2-.4s.4-.7.4-1.3V7.8c0-.6-.1-1-.3-1.3s-.5-.4-1-.4h-1.2v4.7zM55.1 19.4c-.7-.7-1-1.7-1-3.1V7.7c0-1.3.3-2.4 1-3.1s1.6-1.1 2.9-1.1 2.2.4 2.9 1.1 1 1.7 1 3.1v1.4h-2.5V7.5c0-1.1-.4-1.6-1.3-1.6s-1.3.5-1.3 1.6v9c0 1.1.4 1.6 1.3 1.6s1.3-.5 1.3-1.6v-3.2h-1.3v-2.4h3.8v5.4c0 1.3-.3 2.4-1 3.1s-1.6 1.1-2.9 1.1-2.2-.4-2.9-1.1" class="st1"/><path d="M65.9 3.7H73v2.4h-4.5v4.4h3.6v2.4h-3.6V18H73v2.4h-7.1zM77.7 19.4c-.7-.7-1-1.7-1-3.1V7.7c0-1.3.3-2.4 1-3.1s1.6-1.1 2.9-1.1 2.2.4 2.9 1.1 1 1.7 1 3.1v1.4H82V7.5c0-1.1-.4-1.6-1.3-1.6s-1.3.5-1.3 1.6v9c0 1.1.4 1.6 1.3 1.6s1.3-.5 1.3-1.6v-3.2h-1.3v-2.4h3.8v5.4c0 1.3-.3 2.4-1 3.1s-1.6 1.1-2.9 1.1-2.3-.4-2.9-1.1M89.2 19.4c-.7-.7-1-1.7-1-3.1V7.7c0-1.3.3-2.4 1-3.1s1.6-1.1 2.9-1.1 2.2.4 2.9 1.1 1 1.7 1 3.1v1.4h-2.5V7.5c0-1.1-.4-1.6-1.3-1.6s-1.3.5-1.3 1.6v9c0 1.1.4 1.6 1.3 1.6s1.3-.5 1.3-1.6v-3.2h-1.3v-2.4H96v5.4c0 1.3-.3 2.4-1 3.1s-1.6 1.1-2.9 1.1-2.2-.4-2.9-1.1" class="st0"/></svg>
      </a>
    </div>

    <div class="col">
      <h5>Discover</h5>
      <ul>
        <li><a href="/services" title="Services">Services</a></li>
        <li><a href="/work" title="Work">Work</a></li>
        <li><a href="/blog" title="Blog">Blog</a></li>
      </ul>
    </div>
    
    <div class="col">
      <h5>Get in touch</h5>
      <ul>
        <li><a href="tel:+4401174038844" class="">+44 (0) 117 403 8844</a></li>
        <li><a href="mailto:mail@alfaholics.com" class="">contact@lrgegg.com</a></li>
        <li><a class="" href="tel:+447866929640">07866 929 640</a></li>  
      </ul>
    </div>

    <div class="col">
      <h5>Location</h5>
      <p>
        Flat 14, Bridge Quay
        <br />138-141 Redcliff Street
        <br />Bristol
        <br />BS1 6PQ
      </p>
    </div>
  </div>

  <div class="legal">
    <p>
      &copy;  {new Date().getFullYear()} The UK Interior Design Bureau Ltd registered in England and Wales. Registered Number: 07172422
      <br />
      Registered office: Flat 14, Bridge Quay, 138-141 Redcliff Street, Bristol, BS1 6QP, UK
    </p>
  </div>

</footer>

<style type="text/css">
  footer {
    overflow: hidden;
    margin-top:0;
    background-color:var(--theme-color);
    display:block;
    font-size:0.9em;
  }
  footer .wrap {
    max-width:1240px;
    margin:0 auto;
    padding:30px 20px;
    display:flex;
    width:100%;
    flex-direction: row;
    flex-wrap: wrap;
  }
  footer .wrap .col {
    width:25%;
    flex-basis:25%;
    flex-grow:0;
    margin:20px 0;
  }
  footer a {
    text-decoration: none;
    color:#FFF;
  }
  footer .mt-24 {
    margin-top:24px;
  }
  footer svg {
    width:200px;
    height: 200px;
  }
  footer h5 {
    font-size:1.1em;
    color:#FFF;
    font-weight:500;
    font-family: "Bebas Neue", sans-serif;
    text-transform: uppercase;
    margin:0 0 10px;
  }
  footer p {
    line-height:1.6em;
    margin-bottom:0;
    color:#FFF;
  }
  footer ul {
    margin:0;
    padding:0;
    list-style-type: none;
  }
  footer ul li {
    padding-top: 6px;
    margin: 6px 0 0;
    padding: 6px 0 0;
    color:#FFF;
  }
  footer .legal {
    color:#FFF;
    box-sizing:border-box;
    display:block;
    text-align: center;
    font-family: "DM Sans", sans-serif;
    margin:0;
    padding:20px 15px;
    line-height:1.4em;
  }
  footer .legal p {
    font-size:0.85em;
    margin:0;
  }
  @media (max-width: 781px) {
    footer .wrap .col {
      flex-basis: 50%;
    }
    footer .wrap .col:first-child,
    footer .wrap .col:last-child {
      flex-basis: 100%;
    }
  }
</style>