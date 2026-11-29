<script>
  import { page } from '$app/state'
  import SEO from '#lib/components/templates/SEO.svelte'
  
  const imgs = [
    { img:'lotus_elan_body.jpg', caption: 'Lotus Elan Body Diagram' },
    { img:'lotus_elan_airbox.jpg', caption: 'Lotus Elan Airbox Diagram' },
    { img:'lotus_elan_brakes.jpg', caption: 'Lotus Elan Brakes Diagram' },
    { img:'lotus_elan_cooling.jpg', caption: 'Lotus Elan Cooling Diagram' },
    { img:'lotus_elan_door_furniture.jpg', caption: 'Lotus Elan Door Furniture Diagram' },
    { img:'lotus_elan_door.jpg', caption: 'Lotus Elan Door Diagram' },
    { img:'lotus_elan_drivetrain.jpg', caption: 'Lotus Elan Drivetrain Diagram' },
    { img:'lotus_elan_engine.jpg', caption: 'Lotus Elan Engine Diagram' },
    { img:'lotus_elan_gearbox.jpg', caption: 'Lotus Elan Gearbox Diagram' },
    { img:'lotus_elan_hub.jpg', caption: 'Lotus Elan Hub Diagram' },
    { img:'lotus_elan_panels.jpg', caption: 'Lotus Elan Panel Diagram' },
    { img:'lotus_elan_pedals.jpg', caption: 'Lotus Elan Pedals Diagram' },
    { img:'lotus_elan_steering.jpg', caption: 'Lotus Elan Steering Diagram' },
    { img:'lotus_elan_suspension.jpg', caption: 'Lotus Elan Suspension Diagram' },
    { img:'lotus_elan_wheels.jpg', caption: 'Lotus Elan Wheels Diagram' },
    { img:'lotus_elan_wipers.jpg', caption: 'Lotus Elan Wipers Diagram' }
  ]
</script>

<SEO 
  seo={{
    title: 'Lotus Elan Diagrams',
    url: 'https://lrgegg.com/',
    fullURL: `https://lrgegg.com/${page.url.pathname.toString()}`,
    description: 'A selection of photos taken in Bath, Somerset.',
    image: `/images/blog/lotus-elan/lotus-elan-diagrams/lotus_elan_drivetrain.jpg`
  }} 
/>

<div class="container mx-auto">
  <h1>Lotus Elan Diagrams</h1>
  <p>The following are scanned and edited Lotus Elan diagrams.</p>
  <p>These cleaned up images are workshop manual images in high resolution.</p>

  {#each imgs as img}
    <div class="block-img">
      <img 
        src={`/images/${page.url.pathname.toString()}/${img.img}`}
        title={img.caption}
        alt={img.caption}
      />
      <p class="caption">{img.caption}</p>
    </div>
  {/each}

</div>

<style>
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