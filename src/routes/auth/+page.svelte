<script lang="ts">
  import { type PageProps } from "./$types"
  let { data, form }: PageProps = $props();
  import { enhance } from "$app/forms";
</script>

<div class="flex flex-col items-center justify-center h-screen">
  <form use:enhance method="POST" action="?/login">
  {#if form?.success}
     <h1 class="text-green-400">{form?.message}</h1> 
  {:else}
    <h1 class="text-red-400">{form?.message}</h1>
  {/if}
    <h1>Login or register</h1>
    <input name="username" type="text">
    <input name="password" type="password">
    <button>Login</button>
    <button formaction="?/register">Register</button>
  </form>
</div>
