<script lang="ts">
  import { GlassButton } from '@crqch/liquid-glass-svelte'
  import Icon from './Icon.svelte'

  let { onclick }: { onclick: () => void } = $props()
</script>

<!-- A dark tint inside the glass keeps the white label readable over the pale gap between the phones. -->
<GlassButton size="xl" tint={0.45} style="--glass-tint: #0d0e14" icon={playIcon} iconPosition="start" {onclick}>Play</GlassButton>

{#snippet playIcon()}
  <Icon name="play" size={20} />
{/snippet}
