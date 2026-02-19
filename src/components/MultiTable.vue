<template>
    <div v-for="i in 12" :key="i">
        <div v-for="j in 12" :key="j">
            {{ i }} x {{ j }} = {{ i*j }}
        </div>
        <br>
    </div>
</template>