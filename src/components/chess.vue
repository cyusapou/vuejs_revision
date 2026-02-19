<template>
  <div class="board">
    <div v-for="row in 8" :key="row" class="row">
      <div v-for="col in 8" :key="col" class="box"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Chess'
}
</script>
<style scoped>
    .board { 
        display: inline-block;
     }
    .row { 
        display: flex;
     }
    .box { 
        width: 60px;
        height: 60px;
        background: #eee; }

    .row:nth-child(odd) .box:nth-child(even)  { 
        background: #333; 
    }
    .row:nth-child(even) .box:nth-child(odd)  { 
        background: #333; 
        }
</style>
