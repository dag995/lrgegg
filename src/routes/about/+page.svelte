<svelte:head>
	<title>About • LrgEgg</title>
</svelte:head>


<div class="container mx-auto">
  
  <div class="row">
    <div class="col-6 d-middle">
      <h1>LrgEgg • Bristol</h1>

    </div>
    <div class="col-6">
      
    </div>
  </div>

  <div class="row">
    <div class="col-4">
      <p>We have over 10 years expeirence working directly with automotive businesses.</p>
      <p>Optimising approaches and solving industry and business specific issues. Developing markets and working to make you a leader against your direct competition.</p>
    </div>
    <div class="col-4">
      <p>LrgEgg is well placed to support SME businesses that traditionally have decades of experience within the automotive restoration industry.</p>
      <p>These types of businesses focus on specific models of cars and are highly regarded and well respected amongst peers.</p>
    </div>
    <div class="col-4">
      <p>Our expeirence helps resolve problems automotive restoration and parts supply businesses have throught a long history of gathered knowledge.</p>
      <p>Our focus is to allow you to work seamlessly whilst we make strides to develop your business.</p>
    </div>
  </div>

</div>

<style>
  .container {
    min-height:auto;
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
  .row .col-4 {
    flex-grow:0;
    margin:10px 0;
    padding:0;
    width:31.3334%;
    flex-basis:31.3334%;
  }
  .d-middle {
    justify-content: center;
    display: flex;
    flex-direction: column;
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
  @media (max-width: 781px) {
    .row .col-4,
    .row .col-6 {
      flex-basis: 48%;
    }
  }
  @media (max-width: 580px) {
    .row .col-4,
    .row .col-6 {
      flex-basis: 100%;
      gap:0;
    }
  }
</style>