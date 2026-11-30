<svelte:head>
	<title>Automotive Restoration & Parts Specialists • LrgEgg</title>
</svelte:head>

<div class="row" style="max-width:100%;">
  <div class="col-6">
    <div style="padding:5em;height:100%; justify-content:center; display:flex; flex-direction:column;">
      <h1>Automotive Restoration & Parts Specialists Support</h1>
      <p>Over 10 years experience working directly for automotive restoration businesses.</p>
      <p>Businesses who specialise in suppliyng restoration parts and workshop services focusing on a narrow range of specific models.</p>
    </div>
  </div>
  <div class="col-6">
    <img src="/images/home_01.jpg" alt="" title="" />
  </div>
</div>

<div 
  class="row bgBlue" 
  style="max-width:100%;"
>
  <div class="col-6">
    <div style="padding:5em;height:100%; justify-content:center; display:flex; flex-direction:column;">
      <h2>LrgEgg Focus</h2>
      <ul class="list">
        <li>
          <span>01</span> 
          <span>Organise, structure and present product catalogues in a cohesive and coherent way</span>
        </li>
        <li>
          <span>02</span> 
          <span>Custom internal systems that better suit the specific nuances of a automative parts business</span>
        </li>
        <li>
          <span>03</span> 
          <span>Systems to support the day to day activities of a restoration & service workshop.</span>
        </li>
        <li>
          <span>04</span> 
          <span>Functions to better manage profit and margin erosion across a vast catelogue of parts.</span>
        </li>
      </ul>
    </div>
  </div>
  
  <div class="col-6" 
    style="background:var(--theme-color) url('/images/home_02.jpg') no-repeat left bottom; background-size:150%;"
  >

  </div>

</div>

<div class="container mx-auto">

  <div class="row">
    <div class="col-4">
      <h3>Online Presentation</h3>
      <p>Helping businesses better present products and services to vehicle owners.</p>
      <p>Better presense, promoting a lifestyle, clearly showcase product and part catelogue organisation.</p>
    </div>
    
    <div class="col-4">
      <h3>Warehouse & Workshop Management</h3>
      <p>Developing systems that support the day to day running of a busy workshop and parts stores.</p>
    </div>

    <div class="col-4">

    </div>
  </div>
  
  <hr />

  <h2>Services</h2>
  <p>We tailor all our services to meet our clients needs around a tried and tested framework focused on cottage automative restoration businesses.</p>

  <div class="row">

    <div class="col-4">
      <h3>Presentation</h3>
      <ul>
        <li>Website</li>
        <li>Product Photography</li>
        <li>Design & Development</li>
        <li>Print Material</li>
        <li>Language & Content creation</li>
        <li>Search & Filter</li>
        <li>Diagrams & Fitting Guides</li>
      </ul>
    </div>

    <div class="col-4">
      <h3>Digital Systems</h3>
      <ul>
        <li>System Development</li>
        <li>Integration between third-party systems</li>
        <li>Process optimisation</li>
      </ul>
    </div>

    <div class="col-4">
      <h3>Internal Support</h3>
      <ul>
        <li>Stock management</li>
        <li>Warehouse flow (goods in & out)</li>
        <li>Restoration Project Management</li>
        <li>Warehouse Indexing & Structure</li>
      </ul>
    </div>

  </div>

</div>

<style>
  .bgBlue {
    background-color: var(--theme-color);
    color:#FFF;
  }
  .bgBlue h2,
  .bgBlue li {
    color:#FFF;
  }
  ul.list {
    list-style-type: none;
    border-top:solid 1px #FFF;
    margin:20px 0 0;
    padding:0;
  }
  ul.list li {
    border-bottom:solid 1px #FFF;
    padding:20px 0;
    display: flex;
  }
  ul.list li span:first-child {
    width:20%;
  }

  hr {
    margin:5vh 0;
  }
  h1 {
    font-size:clamp(3vw, 4vw, 80px);
    margin:0;
  }
  h2 {
    margin:20px 0 0;
    padding:0;
  }
</style>