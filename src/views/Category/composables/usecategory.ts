import { ref, onMounted, watch } from "vue";
import { geCategoryAPI } from "@/apis/category";
import { useRoute } from "vue-router";

export function useCategory() {
  const route = useRoute();
  const category = ref({});

  const getCategory = async () => {
    const res = await geCategoryAPI(route.params.id);
    category.value = res.result || {};
  };




  watch(() => route.params.id, getCategory);
  return {
    category,
    getCategory
  }
}
