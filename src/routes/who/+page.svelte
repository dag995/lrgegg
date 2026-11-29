<svelte:head>
	<title>Who • LrgEgg</title>
</svelte:head>


<div class="container mx-auto">
  
  <h1>Supported Businesses</h1>
  <div class="row">
    <div class="col">
      <p>Working with a range of Small and Medium-sized Enterprises (SMEs) to help better their digital presence and business processes.</p>
      <p>With a background in helping small service focused businesses and warehouse eCommerce businesses who fulfill B2B and B2C orders directly.</p>
    </div>
    
    <div class="col">
      <p>Understanding how the business operates and what a business has to do day-to-day is key to being able to analyse how best to help.</p>
      <p>An outsiders perspective can provide key insight into what is and isn't working and how a business can better use digital technology to operation seamlessly.</p>
    </div>
    
    <div class="col">
      <img src="/images/photography/TTR-GC-115_01.jpg" alt="Gear Kit" title="Gear Kit" />
    </div>
  </div>
  
  <h2 class="mb-0">Process</h2>
</div>

<div class="side-scroll">
  <div class="item">
    <div>
      <h2>01.</h2>
      <p>We immerse ourselves into your world, gathering granular detail and emphasising with the quirks and facets that make you unique.</p>
    </div>
  </div>

  <div class="item">
    <div>
      <h2>02.</h2>
      <p>We immerse ourselves into your world, gathering granular detail and emphasising with the quirks and facets that make you unique.</p>
    </div>
  </div>

  <div class="item">
    <div>
      <h2>03.</h2>
      <p>Without compromise we strive to deliver solutions for better efficiency, higher productivity and a greater all round experience.</p>
    </div>
  </div>

  <div class="item">
    <div>
      <h2>04.</h2>
      <p>We continue to work alongside your team to fine-tune the processes, better optimise them and identifying edge cases that cause friction.</p>
    </div>
  </div>

  <div class="item">
    <div>
      <h2>05.</h2>
      <p>Working together to develop other avenues to better reach more customers and gain more ground against competitors.</p>
    </div>
  </div>

</div>

<div class="container mx-auto">

</div>

<style>
  .container {
    min-height:auto;
  }
  .mb-0 {
    margin-bottom:0;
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
  .row .col {
    width:31.3334%;
    flex-basis:31.3334%;
    flex-grow:0;
    margin:10px 0;
    padding:0;
  }
  .side-scroll {
    width:100%;
    /* max-width:1240px; */
    margin:0;
    padding:0;
    display:flex;
    flex-wrap:nowrap;
    overflow-x: scroll;
    -ms-overflow-style: none;  /* Internet Explorer 10+ */
    scrollbar-width: none;
  }
  .side-scroll .item {
    padding:0 5px;
    min-width:300px;
    width:100%;
    display: flex;
    transform: translateX(calc(max(1240px, 100vw)/2 - 600px));
  }
  .side-scroll .item div {
    background-color:var(--theme-color);
    border-radius:10px;
    padding:30px 20px;
    width:100%;
    color:#FFF;
    min-height:300px;
  }
  .side-scroll .item div h2 {
    color:#FFF;
    font-size:6.4em;
    margin:30px 0 0;
    padding: 0;
  }
  .side-scroll .item div h2:after {
    content: " ";
    display:block;
    width:80px;
    height:1px;
    background:#FFF;
    margin:40px 0;
  }

  @media (max-width: 781px) {
    .row .col {
      flex-basis: 48%;
    }
  }
  @media (max-width: 580px) {
    .row .col {
      flex-basis: 100%;
      gap:0;
    }
  }
</style>