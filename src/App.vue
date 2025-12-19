<template>
  <div id="app">
    <router-view :rule="rule" @update-rule="handleRuleUpdate" />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { Rule } from './store/definition'

export default defineComponent({
  name: 'App',
  data() {
    return {
      rule: new Rule()
    }
  },
  created() {
    const savedRule = localStorage.getItem('rule')
    if (savedRule) {
      try {
        this.rule = Object.assign(new Rule(), JSON.parse(savedRule))
      } catch (e) {
        console.error('Failed to load rule from localStorage', e)
      }
    }
  },
  methods: {
    handleRuleUpdate(newRule: Rule) {
      this.rule = newRule
      localStorage.setItem('rule', JSON.stringify(newRule))
    }
  }
})
</script>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  background: #f8f9fa;
  color: #333;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

#app {
  min-height: 100vh;
  width: 100%;
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
