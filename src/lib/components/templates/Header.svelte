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
        <svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" id="Layer_1" x="0" y="0" version="1.1" viewBox="0 0 480 140">
          <path fill="#2D2DE8" d="M355.03 88.47c-1.79.1-3.23.19-4.31.3 6.12-1.86 20.89-7.22 23.62-8.15 8.09-2.74 17.38-8.44 17.38-22.36 0-5.59-3.39-10.87-6.71-15.14 1.98 2.2 7.51 4.64 11.31 4.31 4.91-.43 7.14-15.96 1.8-20.11-4.81-3.74-12.29 5.55-27 5.55-12.21 0-20.86-.3-30.33 4.6-6.9 3.57-12.95 9.84-12.95 20.81 0 3.38-.48 17.34 21.39 23.68l-16.86 4.03c-.72.17-1.33.62-1.7 1.25l-6.98 12.01c-.65 1.13-.71 2.5-.14 3.68.7 1.46 2.22 2.33 3.85 2.23 2.77-.01 7.88-.01 10.93-.01-7.99 2.04-16.94 8-16.94 15.89 0 10.36 9.48 18.95 36.77 18.95 15.69 0 40.03-6.16 40.03-25.91-.03-22.78-25.4-26.63-43.16-25.61m4.73-42.48c4.84 0 8.76 5.5 8.76 12.27s-3.93 12.27-8.76 12.27c-4.84 0-8.76-5.5-8.76-12.27s3.92-12.27 8.76-12.27m12.27 74.93c-2.91 3.77-7.32 4.99-11.84 4.99-4.85 0-8.97-1.08-12.33-3.26-5.6-3.61-4.9-9.29-4.85-9.8.37-4.22 3.52-6.77 4.86-7.66 3.52.21 18.31.64 23.59 5.93 2.66 2.65 2.85 6.85.57 9.8M433.84 88.47c-1.79.1-3.23.19-4.31.3 6.12-1.86 20.89-7.22 23.62-8.15 8.09-2.74 17.38-8.44 17.38-22.36 0-5.59-3.39-10.87-6.71-15.14 1.98 2.2 7.51 4.64 11.31 4.31 4.91-.43 7.14-15.96 1.8-20.11-4.81-3.74-12.29 5.55-27 5.55-12.21 0-20.86-.3-30.33 4.6-6.9 3.57-12.95 9.84-12.95 20.81 0 3.38-.48 17.34 21.39 23.68l-16.86 4.03c-.72.17-1.33.62-1.7 1.25l-6.98 12.01c-.65 1.13-.71 2.5-.14 3.68.7 1.46 2.22 2.33 3.85 2.23 2.77-.01 7.88-.01 10.93-.01-7.99 2.04-16.94 8-16.94 15.89 0 10.36 9.48 18.95 36.77 18.95 15.69 0 40.03-6.16 40.03-25.91-.03-22.78-25.4-26.63-43.16-25.61m4.73-42.48c4.84 0 8.76 5.5 8.76 12.27s-3.93 12.27-8.76 12.27c-4.84 0-8.76-5.5-8.76-12.27s3.92-12.27 8.76-12.27m12.27 74.93c-2.91 3.77-7.32 4.99-11.84 4.99-4.85 0-8.97-1.08-12.33-3.26-5.6-3.61-4.9-9.29-4.85-9.8.37-4.22 3.52-6.77 4.86-7.66 3.52.21 18.31.64 23.59 5.93 2.66 2.65 2.85 6.85.57 9.8M217.01 88.47c-1.79.1-3.23.19-4.31.3 6.12-1.86 20.89-7.22 23.62-8.15 8.09-2.74 17.38-8.44 17.38-22.36 0-5.59-3.39-10.87-6.71-15.14 1.98 2.2 7.51 4.64 11.31 4.31 4.91-.43 7.14-15.96 1.8-20.11-4.81-3.74-12.29 5.55-27 5.55-12.21 0-20.86-.3-30.33 4.6-6.9 3.57-12.95 9.84-12.95 20.81 0 3.38-.48 17.34 21.39 23.68l-16.86 4.03c-.72.17-1.33.62-1.7 1.25l-6.98 12.01c-.65 1.13-.71 2.5-.14 3.68.7 1.46 2.22 2.33 3.85 2.23 2.77-.01 7.88-.01 10.93-.01-7.99 2.04-16.94 8-16.94 15.89 0 10.36 9.48 18.95 36.77 18.95 15.69 0 40.03-6.16 40.03-25.91-.02-22.78-25.39-26.63-43.16-25.61m4.73-42.48c4.84 0 8.76 5.5 8.76 12.27s-3.93 12.27-8.76 12.27c-4.84 0-8.76-5.5-8.76-12.27s3.93-12.27 8.76-12.27m12.28 74.93c-2.91 3.77-7.32 4.99-11.84 4.99-4.85 0-8.97-1.08-12.33-3.26-5.6-3.61-4.9-9.29-4.85-9.8.37-4.22 3.52-6.77 4.86-7.66 3.52.21 18.31.64 23.59 5.93 2.66 2.65 2.85 6.85.57 9.8"/>
          <path fill="#2D2DE8" d="M121.5 85.28v-83c0-1.24-1.01-2.26-2.24-2.27-10.24-.09-16.69 1-26.85 4.94-.87.33-1.44 1.18-1.44 2.11v9.22c0 1.25 1.01 2.27 2.26 2.27h4.23l-.02 66.73c0 2.11-1.16 4.04-3.02 5.02l-2.24 1.18a2.25 2.25 0 0 0-1.21 2.01v8.53c0 1.25 1.01 2.27 2.26 2.27h32.48c1.25 0 2.26-1.02 2.26-2.27v-8.53c0-.84-.46-1.61-1.21-2.01l-2.24-1.18a5.68 5.68 0 0 1-3.02-5.02"/>
          <path fill="#2D2DE8" d="M186.15 33.76c-4.81-3.75-12.23 4.23-26.94 4.23l.08.06c-.1.01-.18.04-.22.08v-6.04c0-3.42-2.97-6.06-6.34-5.64l-22.94 2.86a2.27 2.27 0 0 0-1.98 2.26v11.37c0 1.26 1.01 2.28 2.26 2.28 2.42 0 4.38 1.98 4.38 4.42v52.38c0 1.25 1.01 2.27 2.24 2.28 10.24.09 17.02.2 26.85.2.93 0 1.44-1.18 1.44-2.11v-14.4c0-1.25-1.01-2.27-2.26-2.27h-4.23l-.01-34.96c3.02-2.41 5.9-4.47 8.34-4.47 1.39 0 3.15.1 4.54.69l1.74 1.28c1.98 2.21 7.51 4.65 11.31 4.32 4.92-.43 7.07-14.66 1.74-18.82"/>
          <path fill="#2D2DE8" d="M310.67 81.34c-10.12 13.11-31.23 12.5-27.47-7.59 11.33.11 25.03-.1 34.18-7.49 21.7-22.29-4.73-41.08-28.62-33.66-26.03 7.19-42.05 49.78-17.65 67.05 14.69 9.61 35.15 3.64 45.84-10.04.81-.97.9-2.48.19-3.47-1.44-1.34-3.8-7.75-6.47-4.8m-11.02-22.81c-1.66 2.99-14.41 8.37-13.17.87 2.8-6.9 6.18-16.91 13.12-18.13 5.9 1.75 2.56 13.72.05 17.26M58.66 93.12c14.73-14.2 25.78-45.63 12.05-60.17l-.33-.34c-14.4-13.86-46.87-2.37-60.26 13.18-31.47 32.46 17.74 80.46 48.54 47.33"/>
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