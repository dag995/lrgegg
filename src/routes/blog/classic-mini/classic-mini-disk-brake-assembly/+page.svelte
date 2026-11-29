<script>
  import { page } from '$app/state'
  import SEO from '#lib/components/templates/SEO.svelte'
</script>

<SEO 
  seo={{
    title: 'Classic Mini Disk Brake Assembly',
    url: 'https://lrgegg.com/',
    fullURL: `https://lrgegg.com/${page.url.pathname.toString()}`,
    description: 'A selection of photos taken in Bath, Somerset.',
    image: `/images/blog/classic-mini/classic-mini-disk-brake-assembly/mini_disk_brake_assembly_01.jpg`
  }} 
/>

<div class="container mx-auto">
  <h1>Classic Mini Disk Brake Assembly</h1>
  <p>A diagram showing the Classic Mini disk brake assembly.</p>
  <p>These cleaned up images are workshop manual images in high resolution.</p>

  <div class="block-img">
    <img 
      src={`/images/${page.url.pathname.toString()}/mini_disk_brake_assembly_01.jpg`}
      title="Brake Disc Diagram"
      alt="Brake Disc Diagram"
    />
  </div>

  <div class="block-img">
    <img 
      src={`/images/${page.url.pathname.toString()}/mini_disk_brake_assembly_02.jpg`}
      title="Brake Disc Diagram"
      alt="Brake Disc Diagram"
    />
  </div>

  <div class="block-img">
    <img 
      src={`/images/${page.url.pathname.toString()}/mini_disk_brake_assembly_03.jpg`}
      title="On Mini models with a single leading brake shoe arrangement one square headed adjuster is found on each backplate"
      alt="On Mini models with a single leading brake shoe arrangement one square headed adjuster is found on each backplate"
    />
    <p class="caption">On Mini models with a single leading brake shoe arrangement one square headed adjuster is found on each backplate</p>
  </div>
  
  <div class="block-img">
    <img 
      src={`/images/${page.url.pathname.toString()}/mini_disk_brake_assembly_04.jpg`}
      title="On Eli' and Hornet models with twin leading shoe on the front wheels, two adjusters 'A' and 'B' are provided. To tighten the brakes turn the adjusters clockwise 'C'"
      alt="On Eli' and Hornet models with twin leading shoe on the front wheels, two adjusters 'A' and 'B' are provided. To tighten the brakes turn the adjusters clockwise 'C'"
    />
    <p class="caption">On Eli' and Hornet models with twin leading shoe on the front wheels, two adjusters 'A' and 'B' are provided. To tighten the brakes turn the adjusters clockwise 'C'</p>
  </div>
  
  <div class="block-img">
    <img 
      src={`/images/${page.url.pathname.toString()}/mini_disk_brake_assembly_05.jpg`}
      title="Never try to undo the flexible hose before unscrewing the union nut (1) followed by the attachment nut (2)"
      alt="Never try to undo the flexible hose before unscrewing the union nut (1) followed by the attachment nut (2)"
    />

    <p class="caption">Never try to undo the flexible hose before unscrewing the union nut (1) followed by the attachment nut (2)</p>
  </div>

  <div class="row">
    <div class="col-8">
      <img 
        style="border: solid 1px #e6e7e8;"
        src={`/images/${page.url.pathname.toString()}/mini_disk_brake_assembly_06.jpg`}
        title="Exploded view of the Handbrake Mechanism"
        alt="Exploded view of the Handbrake Mechanism"
      />  
    </div>
    <div class="col-4">
      <h4>Exploded view of the Handbrake Mechanism</h4>
      <ol>
        <li>Brake lever</li>
        <li>Release knob</li>
        <li>Felt anti-rattle washer</li>
        <li>Spring</li>
        <li>Plain washer</li>
        <li>Release rod</li>
        <li>Plain waher</li>
        <li>Pawl</li>
        <li>Rivet</li>
        <li>Pawl to pivot rivet</li>
        <li>Fulcrum pin</li>
        <li>Washer</li>
        <li>Ratchet</li>
        <li>Trunnion</li>
        <li>Trunnion washer</li>
        <li>Trunnion</li>
        <li>Lever to floor bolts</li>
        <li>Spring washers</li>
        <li>Nuts</li>
        <li>Hand brake cable</li>
        <li>Adjusting nut</li>
        <li>Adjusting spring</li>
        <li>Plain washer</li>
        <li>Clevis pin</li>
        <li>Hand brake cable fairlead</li>
        <li>Sealing pad</li>
        <li>Fairlead to floor screws (Philips)</li>
        <li>Spring washer</li>
        <li>Nut</li>
        <li>Handbrake lever assembly</li>
      </ol>
    </div>
  </div>

</div>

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
  .row .col-4,
  .row .col-8 {
    flex-grow:0;
    margin:10px 0;
    padding:0;
  }
  .row .col-4 {
    width:31.3334%;
    flex-basis:31.3334%;
  }
  .row .col-8 {
    width:62.6667%;
    flex-basis:62.6667%;
  }
  .block-img {
    background: #FFF;
    padding: 20px;
    border: solid 1px #e6e7e8;
    margin-bottom:20px;
  }
  .block-img .caption {
    font-size: 1em;
    border-top: solid 1px #CCC;
    margin: 20px 0 0;
    padding: 16px 12px 0;
  }
  .container {
    max-width:860px;
  }
</style>