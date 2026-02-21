<script lang="ts">
    import "./layout.css";
    import favicon from "$lib/assets/favicon.svg";
    import { Listgroup } from "flowbite-svelte";
    let { children } = $props();
    let items = ["Message", "Profile", "Settings"];
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<!-- <Listgroup {items} class="w-48" /> -->
{@render children()}
