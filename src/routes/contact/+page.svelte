<svelte:head>
	<title>Contact • LrgEgg</title>
</svelte:head>

<div class="container mx-auto">
  <h1>Contact</h1>
  <div class="row">
    
    <div class="col-3">
      <h4>Phone or Email</h4>
      <p>Get in touch via email or phone.</p>
      <ul>
        <li><a href="mailto:contact@lrgegg.com" title="contact@lrgegg.com">contact@lrgegg.com</a></li>
        <li><a href="tel:01174038844" title="0117 403 8844">+44 (0) 117 403 8844</a></li>
        <li><a href="tel:07866929640" title="07866 929 640">+44 (0) 7866 929 640</a></li>
      </ul>
    </div>

    <div class="col-3">
      <h4>Address</h4>
      <p>Flat 14 <br />Bridge Quay, <br />138-141 Redcliff Street, <br />Bristol, <br />BS1 6QP, <br />UK</p>
    </div>

    <div class="col-6">
      <img src="/images/photography/stratos_wheel_04.jpg" alt="Lancia Stratos Wheels" title="Lancia Stratos Wheels" />
    </div>
  
  </div>
</div>

<style>
  h4 {
    margin-bottom:0;
  }
  .row ul {
    list-style-type:none;
    margin:0;
    padding:0;
    border-top:solid 1px #CCC;
  }
  .row ul li {
    padding:10px 0;
    border-bottom:solid 1px #CCC;
  }
  .row {
    max-width:1240px;
    margin:0 auto;
    padding:0;
    display:flex;
    width:100%;
    flex-direction: row;
    flex-wrap: wrap;
    gap:2%;
  }
  .row .col-6 {
    flex-grow:0;
    margin:10px 0;
    padding:0;
    width:48%;
    flex-basis:48%;
  }
  .row .col-3 {
    flex-grow:0;
    margin:10px 0;
    padding:0;
    width:24%;
    flex-basis:24%;
  }
</style>