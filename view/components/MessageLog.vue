<template>
  <div class="message-log" ref="container">
    <div class="messages-container">
      <div v-for="(msg, index) in messages" :key="index" class="message-item">
        {{ msg }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MessageLog',
  props: {
    messages: { type: Array, required: true },
    height: { type: Number, required: true }
  },
  watch: {
    messages: {
      handler() {
        this.$nextTick(() => {
          this.scrollToBottom()
        })
      },
      deep: true
    }
  },
  methods: {
    scrollToBottom() {
      const container = this.$refs.container
      if (container) {
        container.scrollTop = container.scrollHeight
      }
    }
  },
  mounted() {
    this.scrollToBottom()
  }
}
</script>

<style scoped>
.message-log {
  display: flex;
  flex-direction: column;
  color: lightgray;
  height: v-bind("`${height}px`");
  overflow-y: auto;
  border: 1px solid #444;
  padding: 0.5rem;
  background-color: rgba(0, 0, 0, 0.3);
  font-size: 0.9em;
  line-height: 1.3;
}

.messages-container {
  display: flex;
  flex-direction: column;
}

.message-item {
  padding: 0.2rem 0;
  word-wrap: break-word;
}

.message-item:hover {
  background-color: rgba(128, 128, 128, 0.2);
}

/* Scrollbar styling */
.message-log::-webkit-scrollbar {
  width: 8px;
}

.message-log::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.1);
}

.message-log::-webkit-scrollbar-thumb {
  background: rgba(128, 128, 128, 0.5);
  border-radius: 4px;
}

.message-log::-webkit-scrollbar-thumb:hover {
  background: rgba(128, 128, 128, 0.7);
}
</style>
