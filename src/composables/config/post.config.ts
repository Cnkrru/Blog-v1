// 该文件由编译管线自动生成，请勿手动修改
import type { CleanData, PostData } from '../common/type'

// 原始数据：frontmatter 全字段 + 编译期派生，仅文章页 SEO 使用
export const rawPostData: PostData = {
  "post-1": {
    "order": 1,
    "title": "Hello world",
    "date": "2026-10-04",
    "category": "随笔",
    "tags": [
      "blog",
      "markdown"
    ],
    "description": "一个使用 Vue 3、Vite 等现代前端技术栈构建的个人博客项目，包含 Markdown 渲染、代码高亮、数学公式支持等功能，也支持一些自定义组件",
    "keywords": "个人博客, Vue 3",
    "updated": "",
    "wordCount": 1591,
    "readingTime": 6
  },
  "post-10": {
    "order": 10,
    "title": "WindowsOS-2-python开发环境配置",
    "date": "2026-11-29",
    "category": "WindowsOS",
    "tags": [
      "Windows",
      "python"
    ],
    "description": "记录Windows上配置开发环境的方法",
    "keywords": "Windows，python",
    "updated": "",
    "wordCount": 1005,
    "readingTime": 4
  },
  "post-11": {
    "order": 11,
    "title": "WindowsOS-3-JavaScript开发环境配置",
    "date": "2026-12-01",
    "category": "WindowsOS",
    "tags": [
      "Windows",
      "JavaScript",
      "node",
      "nvm"
    ],
    "description": "记录Windows上配置JavaScript开发环境的方法",
    "keywords": "Windows，JavaScript",
    "updated": "",
    "wordCount": 961,
    "readingTime": 4
  },
  "post-12": {
    "order": 12,
    "title": "WindowsOS-4-go开发环境配置",
    "date": "2026-12-05",
    "category": "WindowsOS",
    "tags": [
      "Windows",
      "go"
    ],
    "description": "记录Windows上配置go开发环境的方法",
    "keywords": "Windows，go",
    "updated": "",
    "wordCount": 915,
    "readingTime": 4
  },
  "post-13": {
    "order": 13,
    "title": "WindowsOS-5-C语言和C++开发环境配置",
    "date": "2026-12-11",
    "category": "WindowsOS",
    "tags": [
      "Windows",
      "C",
      "C++"
    ],
    "description": "记录Windows上配置C语言和C++开发环境的方法",
    "keywords": "Windows，C，C++",
    "updated": "",
    "wordCount": 276,
    "readingTime": 1
  },
  "post-2": {
    "order": 2,
    "title": "typescript-1-项目初始化",
    "date": "2026-10-18",
    "category": "typescript",
    "tags": [
      "node",
      "npm"
    ],
    "description": "记录JavaScript初始化流程",
    "keywords": "typescript",
    "updated": "",
    "wordCount": 431,
    "readingTime": 2
  },
  "post-3": {
    "order": 3,
    "title": "blog-1-站点年龄组件",
    "date": "2026-10-24",
    "category": "前端",
    "tags": [
      "blog",
      "JavaScript"
    ],
    "description": "记录blog页脚的组件——siteage的做法",
    "keywords": "blog,siteage",
    "updated": "",
    "wordCount": 667,
    "readingTime": 3
  },
  "post-4": {
    "order": 4,
    "title": "blog-2-版权组件",
    "date": "2026-10-25",
    "category": "前端",
    "tags": [
      "blog",
      "JavaScript"
    ],
    "description": "记录blog页脚的版权组件的做法",
    "keywords": "blog,copyright",
    "updated": "",
    "wordCount": 269,
    "readingTime": 1
  },
  "post-5": {
    "order": 5,
    "title": "blog-3-天气IP组件",
    "date": "2026-10-26",
    "category": "前端",
    "tags": [
      "blog",
      "API"
    ],
    "description": "记录blog侧边栏天气组件的做法",
    "keywords": "blog,weather,ip",
    "updated": "",
    "wordCount": 711,
    "readingTime": 3
  },
  "post-6": {
    "order": 6,
    "title": "typescript-2-代码规范工具配置",
    "date": "2026-10-30",
    "category": "typescript",
    "tags": [
      "eslint",
      "prettier"
    ],
    "description": "记录ts的代码规范工具的配置",
    "keywords": "typescript.代码规范工具",
    "updated": "",
    "wordCount": 695,
    "readingTime": 3
  },
  "post-7": {
    "order": 7,
    "title": "blog-4-vue-router的使用方法",
    "date": "2026-11-06",
    "category": "前端",
    "tags": [
      "blog",
      "vue",
      "vue-router"
    ],
    "description": "记录vue-router的使用方法",
    "keywords": "vue",
    "updated": "",
    "wordCount": 479,
    "readingTime": 2
  },
  "post-8": {
    "order": 8,
    "title": "WindowsOS-1-开发环境配置",
    "date": "2026-11-16",
    "category": "WindowsOS",
    "tags": [
      "Windows",
      "环境变量"
    ],
    "description": "记录WindowsOS的开发环境配置",
    "keywords": "WindowsOS",
    "updated": "",
    "wordCount": 227,
    "readingTime": 1
  },
  "post-9": {
    "order": 9,
    "title": "东电-1-面包店",
    "date": "2026-11-22",
    "category": "随笔",
    "tags": [
      "东电"
    ],
    "description": "记录在东电上大学的一些事情",
    "keywords": "东北电力大学",
    "updated": "",
    "wordCount": 902,
    "readingTime": 4
  }
}

// 清洗数据：只保留组件需要的字段，数组顺序 = order 升序
export const postData: CleanData[] = [
  {
    "key": "post-1",
    "title": "Hello world",
    "date": "2026-10-04",
    "updated": "",
    "category": "随笔",
    "tags": [
      "blog",
      "markdown"
    ],
    "wordCount": 1591,
    "readingTime": 6
  },
  {
    "key": "post-2",
    "title": "typescript-1-项目初始化",
    "date": "2026-10-18",
    "updated": "",
    "category": "typescript",
    "tags": [
      "node",
      "npm"
    ],
    "wordCount": 431,
    "readingTime": 2
  },
  {
    "key": "post-3",
    "title": "blog-1-站点年龄组件",
    "date": "2026-10-24",
    "updated": "",
    "category": "前端",
    "tags": [
      "blog",
      "JavaScript"
    ],
    "wordCount": 667,
    "readingTime": 3
  },
  {
    "key": "post-4",
    "title": "blog-2-版权组件",
    "date": "2026-10-25",
    "updated": "",
    "category": "前端",
    "tags": [
      "blog",
      "JavaScript"
    ],
    "wordCount": 269,
    "readingTime": 1
  },
  {
    "key": "post-5",
    "title": "blog-3-天气IP组件",
    "date": "2026-10-26",
    "updated": "",
    "category": "前端",
    "tags": [
      "blog",
      "API"
    ],
    "wordCount": 711,
    "readingTime": 3
  },
  {
    "key": "post-6",
    "title": "typescript-2-代码规范工具配置",
    "date": "2026-10-30",
    "updated": "",
    "category": "typescript",
    "tags": [
      "eslint",
      "prettier"
    ],
    "wordCount": 695,
    "readingTime": 3
  },
  {
    "key": "post-7",
    "title": "blog-4-vue-router的使用方法",
    "date": "2026-11-06",
    "updated": "",
    "category": "前端",
    "tags": [
      "blog",
      "vue",
      "vue-router"
    ],
    "wordCount": 479,
    "readingTime": 2
  },
  {
    "key": "post-8",
    "title": "WindowsOS-1-开发环境配置",
    "date": "2026-11-16",
    "updated": "",
    "category": "WindowsOS",
    "tags": [
      "Windows",
      "环境变量"
    ],
    "wordCount": 227,
    "readingTime": 1
  },
  {
    "key": "post-9",
    "title": "东电-1-面包店",
    "date": "2026-11-22",
    "updated": "",
    "category": "随笔",
    "tags": [
      "东电"
    ],
    "wordCount": 902,
    "readingTime": 4
  },
  {
    "key": "post-10",
    "title": "WindowsOS-2-python开发环境配置",
    "date": "2026-11-29",
    "updated": "",
    "category": "WindowsOS",
    "tags": [
      "Windows",
      "python"
    ],
    "wordCount": 1005,
    "readingTime": 4
  },
  {
    "key": "post-11",
    "title": "WindowsOS-3-JavaScript开发环境配置",
    "date": "2026-12-01",
    "updated": "",
    "category": "WindowsOS",
    "tags": [
      "Windows",
      "JavaScript",
      "node",
      "nvm"
    ],
    "wordCount": 961,
    "readingTime": 4
  },
  {
    "key": "post-12",
    "title": "WindowsOS-4-go开发环境配置",
    "date": "2026-12-05",
    "updated": "",
    "category": "WindowsOS",
    "tags": [
      "Windows",
      "go"
    ],
    "wordCount": 915,
    "readingTime": 4
  },
  {
    "key": "post-13",
    "title": "WindowsOS-5-C语言和C++开发环境配置",
    "date": "2026-12-11",
    "updated": "",
    "category": "WindowsOS",
    "tags": [
      "Windows",
      "C",
      "C++"
    ],
    "wordCount": 276,
    "readingTime": 1
  }
]
