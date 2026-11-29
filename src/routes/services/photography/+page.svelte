<svelte:head>
	<title>Photography • Services • LrgEgg</title>
</svelte:head>


<div class="container mx-auto">
  <h1>Photography</h1>
  <p>Studio product photography is a hightly important aspect to any eCommerce or warehouse driven business.</p>
  <p>Honest and clear photography in high resolution and quality is an important stage in the buying process.</p>
  <hr />
  <h2>Styles</h2>
  <div class="row">
    <div class="col">
      <img src="/images/photography/carbon_fibre_bonnet_gt_early_02.jpg" title="Bonnet" alt="Bonnet" />
      <h3 class="mb-0">Pack Shots</h3>
      <p>White-out pack shot photography for eCommerce allows uniformity when looking across a category or catalogue of products.</p>
    </div>
    <div class="col">
      <img src="/images/photography/6-pot_superleggera_brake_package_01C.jpg" title="6 Pot Brake Package" alt="6 Pot Brake Package" />
      <h3 class="mb-0">Exploded Diagrams</h3>
      <p>Presenting products together to demonstate how they relate to each other.</p>
    </div>
    <div class="col">
      <img src="/images/photography/oil_temprature_sender_01.jpg" title="Oil Temprature Sender" alt="Oil Temprature Sender" />
      <h3 class="mb-0">Lifestyle</h3>
      <p>Atmospheric and moody photography for product promotion. Lifestyle photography is important for social media and product dynamism.</p>
    </div>
  </div>

  <hr />

  <h2>Subjects & Considerations</h2>
  <div class="row">
    
    <div class="col">
      <img src="/images/photography/3_4_window_catch_pair.jpg" title="3/4 Window Catch Pair" alt="3/4 Window Catch Pair" />
      <h3>Chrome & Metal</h3>
      <p>Mirror finish items such as polished stainless steel can prove to be complicated</p>
    </div>
    
    <div class="col">
      <img src="/images/photography/door_glass_giulietta_sprint_01.jpg" title="Glass" alt="Glass" />
      <h3>Glass</h3>
      <p>Glass by its nature can be hard to capture honestly and editing glass to look natural.</p>
    </div>

    <div class="col">
      <img src="/images/photography/carbon_fibre_bonnet_gt_late_04.jpg" title="Carbon Fibre" alt="Carbon Fibre" />
      <h3>Specialist Materials</h3>
      <p>Certain materials cannot be edited due to the pattern or texture which is why it is important to get the best unedited quality.</p>
    </div>
    
    <div class="col">
      <img src="/images/photography/TTR-EX-009_01.jpg" title="Shadows & Reflections" alt="Shadows & Reflections" />
      <h3>Shadows & Reflections</h3>
      <p>Avoiding shadows and reflections provides a cleaner outcome and avoids abigious reading of a photo.</p>
    </div>

    <div class="col">
      <img src="/images/photography/dash_lightbulb_01.jpg" title="Light Bulb" alt="Light Bulb" />
      <h3>Small Items</h3>
      <p>Small and tiny items are sometimes only identifable by look, in-focus, detailed photogrpahy can make identifaction much easier.</p>
    </div>

    <div class="col">
      <img src="/images/photography/gta_corsa_gearbox_03C.jpg" title="GTA Corsa Gearbox" alt="GTA Corsa Gearbox" />
      <h3>Oversized & Heavy Items</h3>
      <p>Logistically more difficult larger, heavier items can be photographed from a number of angles.</p>
      <p></p>
    </div>
    
    <div class="col">
      <img src="/images/photography/rear_light_spider_s3_01.jpg" title="Rear Lights" alt="Rear Lights" />
      <h3>Orientation</h3>
      <p>Correctly orientation can deliver confidence in the viewer that you understand the product.</p>
    </div>
  
  </div>

</div><!-- CONTAINER -->

<style>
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
  .mb-0 {
    margin-bottom:0;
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