<script lang="ts">
  import { PasswordInput } from '@ark-ui/svelte/password-input'

  interface Props extends PasswordInput.ContextProps {}

  let props: Props = $props()
</script>

<PasswordInput.Context {...props} />
