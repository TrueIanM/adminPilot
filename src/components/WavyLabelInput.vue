<template>
  <div class="form-control">
    <!-- Input field bound to localValue with validation styling -->
    <input
      :type="props.Type"
      :required="props.Required"
      v-model="localValue"
      :class="{ invalid: !isValid }"
    />

    <!-- Animated floating label -->
    <label>
      <span
        v-for="(letter, index) in label"
        :style="{ transitionDelay: getDelay(index) }"
      >
        {{ letter }}
      </span>
    </label>

    <!-- Error message displayed only when validation fails -->
    <p class="message" v-if="!isValid">{{ errorMessage }}</p>
  </div>
</template>

<script setup>
import { computed, ref, watch } from "vue";

/**
 * Props:
 * - modelValue: initial value (supports v-model binding)
 * - Type: input type (e.g., text, email, password)
 * - Label: label text displayed with animation
 * - Required: whether the input must be filled
 * - validator: optional validation function (returns true/false)
 * - errorMessage: message displayed when validation fails
 */
const props = defineProps({
  modelValue: String,
  Type: String,
  Label: String,
  Required: Boolean,
  validator: Function,
  errorMessage: String,
});

// Split label text into individual characters for staggered animation
const label = computed(() => props.Label.split(""));

// Helper function for animation delay per character
function getDelay(index) {
  return index * 50 + "ms";
}

// Emit event for v-model two-way binding
const emit = defineEmits(["update:modelValue"]);

// Local copy of modelValue (reactive input binding)
const localValue = ref(props.modelValue);

// Sync local input value with parent component via v-model
watch(localValue, (newValue) => {
  emit("update:modelValue", newValue);
});

// Validation logic:
// - Always valid if empty (allows typing before validation)
// - If validator exists, apply it to current input value
const isValid = computed(() => {
  if (localValue.value.length < 1) return true;
  if (!props.validator) return true;
  return props.validator(localValue.value);
});
</script>
