<svelte:head>
	<title>Automotive Restoration & Parts Specialists • LrgEgg</title>
</svelte:head>

<div class="container mx-auto">

  <h1>Automotive Restoration & Parts Specialists Support</h1>
  <p>Over 10 years experience working directly for automotive restoration businesses.</p>
  <p>Businesses who specialise in suppliyng restoration parts and workshop services focusing on a narrow range of specific models.</p>
  <h2>LrgEgg Focus</h2>
  <ol>
    <li>Organise, structure and present product catalogues in a cohesive and coherent way</li>
    <li>Custom internal systems that better suit the specific nuances of a automative parts business</li>
    <li>Systems to support the day to day activities of a restoration & service workshop.</li>
    <li>Functions to better manage profit and margin erosion across a vast catelogue of parts.</li>
  </ol>

  <hr />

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
  hr {
    margin:5vh 0;
  }
  h1 {
    font-size:6rem;
    font-size:clamp(8vw, 10vw, 180px);
    margin-bottom:0;
  }
  h2 {
    margin:20px 0 0;
    padding:0;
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
  .row .col-4 {
    flex-grow:0;
    margin:10px 0;
    padding:0;
  }
  .row .col-4 {
    width:31.3334%;
    flex-basis:31.3334%;
  }

  @media (max-width: 781px) {
    .row .col-4 {
      flex-basis: 48%;
    }
  }
  @media (max-width: 580px) {
    .row .col-4 {
      flex-basis: 100%;
      gap:0;
    }
  }
</style>