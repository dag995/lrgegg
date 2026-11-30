<script>
  import { onMount, onDestroy } from 'svelte'

  const scrollNavBar = 110
	let lastScroll = 0
	let show = $state(false)
	let hoverMenu = $state('')
	let headerBg = $state(false)
	let mobile = $state(false)

	onMount(() => {
		window.onscroll = () => {
			const current = window.scrollY
			show = current < scrollNavBar || current < lastScroll ? false : true			
			if( ( current + 10 ) < lastScroll ) {
				headerBg = false
				hoverMenu = ''
			}
			if( (current + 10) > lastScroll ) hoverMenu = ''
			lastScroll = current
		}
	})
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<header 
  onmouseenter={() => { headerBg = true }}
  onmouseleave={() => { }}
  class={`main-header ${headerBg || hoverMenu ? 'bgFFF' : ''}`}
  class:scrolled={show}
>
  <div class="wrapper">
    <div class="inner-wrapper">
      
      <a href="/" class="logo" aria-label="home">
        <svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" x="0" y="0" version="1.1" viewBox="0 0 96 23">
          <style>.st3{fill:#2D2DE8}</style>
          <path d="M17.5 19.7c4.4-4.2 7.7-13.5 3.6-17.8l-.1-.1C16.7-2.3 7 1.1 3 5.7c-9.4 9.6 5.3 23.8 14.5 14" class="st3"/>
          <path d="M32 3.7h2.6v14.2h4.3v2.4H32zM42.5 3.7h3.8c1.3 0 2.3.3 2.9.9s.9 1.6.9 2.9v1c0 1.7-.6 2.8-1.7 3.3.6.2 1.1.6 1.3 1.2.3.6.4 1.4.4 2.3v4c0 .3.1.6.2.9h-2.6c-.1-.3-.2-.5-.2-.8v-4.3c0-.8-.1-1.3-.4-1.6-.2-.3-.7-.4-1.3-.4h-.9v7.1h-2.6V3.7zm3.5 7.1c.5 0 .9-.1 1.2-.4s.4-.7.4-1.3V7.8c0-.6-.1-1-.3-1.3s-.5-.4-1-.4h-1.2v4.7zM55.1 19.4c-.7-.7-1-1.7-1-3.1V7.7c0-1.3.3-2.4 1-3.1s1.6-1.1 2.9-1.1 2.2.4 2.9 1.1 1 1.7 1 3.1v1.4h-2.5V7.5c0-1.1-.4-1.6-1.3-1.6s-1.3.5-1.3 1.6v9c0 1.1.4 1.6 1.3 1.6s1.3-.5 1.3-1.6v-3.2h-1.3v-2.4h3.8v5.4c0 1.3-.3 2.4-1 3.1s-1.6 1.1-2.9 1.1-2.2-.4-2.9-1.1" class="st3"/>
          <path d="M65.9 3.7H73v2.4h-4.5v4.4h3.6v2.4h-3.6V18H73v2.4h-7.1zM77.7 19.4c-.7-.7-1-1.7-1-3.1V7.7c0-1.3.3-2.4 1-3.1s1.6-1.1 2.9-1.1 2.2.4 2.9 1.1 1 1.7 1 3.1v1.4H82V7.5c0-1.1-.4-1.6-1.3-1.6s-1.3.5-1.3 1.6v9c0 1.1.4 1.6 1.3 1.6s1.3-.5 1.3-1.6v-3.2h-1.3v-2.4h3.8v5.4c0 1.3-.3 2.4-1 3.1s-1.6 1.1-2.9 1.1-2.3-.4-2.9-1.1M89.2 19.4c-.7-.7-1-1.7-1-3.1V7.7c0-1.3.3-2.4 1-3.1s1.6-1.1 2.9-1.1 2.2.4 2.9 1.1 1 1.7 1 3.1v1.4h-2.5V7.5c0-1.1-.4-1.6-1.3-1.6s-1.3.5-1.3 1.6v9c0 1.1.4 1.6 1.3 1.6s1.3-.5 1.3-1.6v-3.2h-1.3v-2.4H96v5.4c0 1.3-.3 2.4-1 3.1s-1.6 1.1-2.9 1.1-2.2-.4-2.9-1.1" class="st3"/>
        </svg>
      </a>

      <nav class={mobile ? 'active' : ''}>
        <ul class="nav">
          <li><a href="/about" title="About" target="_self">About</a></li>
          <li><a href="/who" title="Who" target="_self">Who</a></li>
          <li><a href="/services" title="Services" target="_self">Services</a></li>
          <li><a href="/work" title="Work" target="_self">Work</a></li>
          <li><a href="/contact" title="Contact" target="_self">Contact</a></li>
        </ul>
      </nav>
      <a
        href="/" 
        title="Mobile Menu Open" 
        class={`mobile_menu${mobile ? ' active' : ''}`}
        aria-label="mobile menu open"
        onclick={e => {
          e.preventDefault()
          mobile = !mobile
        }}
      ></a>

    </div>
  </div>
</header>

<style type="text/css">
  header {
    width: 100%;
    z-index: 500;
    position: relative;
    position: fixed;
    top: 0;
    left: 0;
    transition: background-color 0.3s ease-in-out, top 0.6s ease-in-out;
    border-bottom:solid 1px var(--theme-color);
    background-color:rgba(255,255,255,0.9);
  }
  header.bgFFF {
    background-color: #FFF;
  }
  header.scrolled {
    transition:background-color 0.3s ease-in-out, top 0.6s ease-in-out;
    top:-150px;
  }
  header .wrapper {
    padding:10px 15px;
  }
  header .inner-wrapper {
    max-width:1240px;
    margin:0 auto;
    display:flex;
    align-items: center;
    justify-content: space-between;
  }
  header .logo {
    display: block;
    width:120px;
  }
  header svg {
    width: 120px;
    height: auto;
    fill: #122E49;
  }
  header ul {
    list-style: none;
    padding: 0;
    display:flex;
    flex-direction:row;
    justify-content:center;
    gap:5px;
    margin:0;
  }
  header ul li {
    position:relative;
    align-items:center;
    display:flex;
    color:#222;
    margin:0;
  }
  header ul li {
    color:#222;
    font-size:1em;
  }
  header ul li a {
    color:#222;
    padding:6px 20px;
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    border-radius:20px;
  }
  header ul li a:hover {
    color:var(--theme-color);
  }
  header .mobile_menu { 
    display:none; 
    z-index:10000;
  }
  @media ( max-width: 1000px ) {
    header ul {
      flex-wrap: nowrap;
    }
  }
  @media ( max-width: 720px ) {
    header ul {
      flex-wrap: wrap;
    }
  }
  @media ( max-width: 600px ) {
    header .mobile_menu {
      display:block;
      width:30px;
      height:10px;
      position: relative;
    }
    header .mobile_menu:before,
    header .mobile_menu:after {
      display:block;
      content: ' ';
      position: relative;
      position: absolute;
      height:1.5px;
      width:100%;
      background-color:#222;
      left:0;
    }
    header .mobile_menu:before { top:0; }
    header .mobile_menu:after { bottom:0; }

    header .mobile_menu.active:before {
      top:calc(50% - 1px);
      transform:rotate(45deg);
    }
    header .mobile_menu.active:after {
      bottom:calc(50% - 1px);
      transform:rotate(-45deg);
    }

    header nav {
      display:none;
    }
    header ul { 
      flex-wrap: nowrap;
    }
    header nav.active {
      display:block;
      position: relative;
      position: fixed;
      top:0;
      left:0;
      width:100%;
      height:100vh;
      background:#FFF;
    }
    header nav.active ul {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height:100vh;
      gap:0;
      padding:30px;
    }
    header nav.active ul li {
      font-size:1.4em;
      width:100%;
      display: block;
      text-align: center;
      padding:0;
      margin:0;
    }
    header nav.active ul li a {
      color:#222;
      padding:12px 20px;
      margin:0;
      width:100%;
      border-bottom:solid 1px #CCC;
      border-radius: 0;
      display: block;
    }
    header nav.active ul li:last-child a {
      border-bottom:0;
    }
  }
</style>