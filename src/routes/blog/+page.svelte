<script>
  import { posts } from "#lib/components/assets/blog_feed"
</script>

<svelte:head>
	<title>Blog • LrgEgg</title>
</svelte:head>


<div class="container mx-auto">
  <h1>Blog</h1>
  <p>Some useful articles about restoration car businesses.</p>

  {#each posts as post} 
    <div class="columns">
      <div>
        <a href={`/blog/${post.category}/${post.url}`} title={post.title}>
          <img src={`/images/blog/${post.category}/${post.url}/${post.img}`} alt={post.title} />
        </a>
      </div>
      <div>
        <h2><a href={`/blog/${post.category}/${post.url}`} title={post.title}>{post.title}</a></h2>
        <p>{post.desc}</p>
        <p><a href={`/blog/${post.category}/${post.url}`} class="button-p" title={post.title}>Read more</a></p>
      </div>
    </div>
  {/each}

</div>
<style>
  .columns {
    display:flex;
    gap:2%;
    flex-wrap: wrap;
    width:100%;
    margin-top:5vh;
    padding-top:5vh;
    border-top:solid 1px #CCC;
  }
  .columns div {
    flex-basis:49%;
    width:49%;
    display:flex;
    flex-direction: column;
    justify-content: center;
    gap:0;
  }
  .columns img {
    border: solid 1px #e6e7e8;
  }
  .columns div h2 {
    margin:0 0 10px;
    line-height: normal;
  }
  .columns div p {
    margin-top:0;
  }
  .columns div p:last-child {
    margin-bottom:0;
  }

  @media (max-width:860px) {
    .columns div {
      flex-basis:100%;
      width: 100%;
    }
  }
</style>