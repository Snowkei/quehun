<template>
  <div class="block-select">
    <div v-if="type === 'pon'" class="block-group">
      <pai-select :name="'H' + cvt(name)" class="pai-large" />
      <pai-select :name="cvt(name)" class="pai-normal" />
      <pai-select :name="cvt(name)" class="pai-normal" />
    </div>
    <div v-else-if="type === 'chi'" class="block-group">
      <pai-select :name="'H' + cvt(name)" class="pai-large" />
      <pai-select :name="cvt(next(name))" class="pai-normal" />
      <pai-select :name="cvt(next(next(name)))" class="pai-normal" />
    </div>
    <div v-else-if="type === 'kan'" class="block-group">
      <pai-select :name="'H' + cvt(name)" class="pai-large" />
      <pai-select :name="cvt(name)" class="pai-normal" />
      <pai-select :name="cvt(name)" class="pai-normal" />
      <pai-select :name="cvt(name)" class="pai-normal" />
    </div>
    <div v-else-if="type === 'ankan'" class="block-group ankan">
      <pai-select name="B" class="pai-normal" />
      <pai-select :name="cvt(name)" class="pai-normal" />
      <pai-select :name="cvt(name)" class="pai-normal" />
      <pai-select name="B" class="pai-normal" />
    </div>
    <div v-else-if="type === 'dora'" class="block-group">
      <pai-select :name="cvt(name)" class="pai-normal" />
    </div>
    <div v-else-if="type === 'ura'" class="block-group">
      <pai-select :name="cvt(name)" class="pai-normal" />
    </div>
  </div>
</template>

<script>
import PaiSelect from './PaiSelect.vue'

export default {
  name: 'BlockSelect',
  components: {
    PaiSelect,
  },
  props: {
    type: String,
    name: String,
    red: {
      type: Number,
      default: 0
    }
  },
  methods: {
    next(name) {
      return (parseInt(name[0]) + 1) + name[1]
    },
    cvt(name) {
      // 处理红宝牌
      if (name[0] === '5' && this.red > 0) {
        return '0' + name[1]
      }
      return name
    }
  }
}
</script>

<style scoped>
.block-select {
  display: inline-block;
}

.block-group {
  display: flex;
  gap: 0.1rem;
  align-items: flex-end;
  background: rgba(66, 185, 131, 0.05);
  padding: 0.2rem;
  border-radius: 6px;
  border: 1px solid rgba(66, 185, 131, 0.2);
}

.block-group.ankan {
  background: rgba(100, 100, 100, 0.05);
  border-color: rgba(100, 100, 100, 0.2);
}

/* 移动端优化 */
@media (max-width: 768px) {
  .block-group {
    gap: 0.05rem;
    padding: 0.15rem;
  }
  
  .pai-large {
    transform: scale(0.85);
  }
  
  .pai-normal {
    transform: scale(0.75);
  }
}

/* 桌面端 */
@media (min-width: 769px) {
  .pai-large {
    transform: scale(1);
  }
  
  .pai-normal {
    transform: scale(0.9);
  }
}
</style>
