<script lang="ts">
    import { enhance } from "$app/forms";
    let { data } = $props();
</script>

<div class="flex flex-col items-center justify-center h-screen">
    <h1>Welcome {data.user.username}</h1>
    <h1>Your balance is ${data.user.balance}</h1>
    <form use:enhance method="POST" action="?/sendMoney">
        <h1>Send money</h1>
        <input name="username" type="text" />
        <input name="amount" type="number" />
        <button>Send</button>
    </form>
</div>
