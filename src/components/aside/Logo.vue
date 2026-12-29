<script lang="ts" setup>
import { toolVersion } from "../../helpers/version";

const { title } = defineProps<{
  title: string;
}>();
</script>

<template>
  <div class="logo">
    <a href="https://luriddream.com" title="Show all tools">Lurid Dream's</a>
    <div class="logo__container">
      <h1>{{ title }}</h1>
      <a
        class="logo__ver"
        href="https://github.com/luriddream/textures-tool/releases"
        target="_blank"
        rel="noopener nofollow"
        title="Show chengelog"
      >
        {{ toolVersion }}
      </a>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use "../../styles/var";

.logo {
  padding: var.$spacing;
  padding-bottom: 0;

  a {
    color: var.$color-text;
    text-decoration: none;
    font-size: small;

    &:hover {
      text-decoration: underline;
    }
  }

  &__container {
    display: flex;
    justify-content: space-between;
    align-items: end;

    h1 {
      margin: 0;
    }
  }

  &__ver {
    margin-bottom: 0.3rem;
  }
}
</style>
