---
layout: false
head:
  - - meta
    - http-equiv: refresh
      content: "0; url=/en/0.7/"
  - - meta
    - name: robots
      content: noindex
---

<script setup>
import { onMounted } from "vue"
import { useRouter } from "vitepress"

const router = useRouter()

onMounted(() => router.go("/en/0.7/"))
</script>
