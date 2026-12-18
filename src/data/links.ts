import {
  IconActivity,
  IconArticle,
  IconBooks,
  IconBrain,
  IconBrandDocker,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandTelegram,
  IconBrandWhatsapp,
  IconBrandX,
  IconBriefcase,
  IconBuildingCommunity,
  IconCertificate,
  IconCloud,
  IconCoin,
  IconDeviceImacQuestion,
  IconFileSpreadsheet,
  IconFileText,
  IconFileTypeDoc,
  IconHeartbeat,
  IconLayoutDashboard,
  IconMail,
  IconMap2,
  IconNotebook,
  IconPlugConnected,
  IconPresentationAnalytics,
  IconRobot,
  IconSchool,
  IconSettingsCog,
  IconSparkles,
  IconTools,
  IconUsersGroup,
  IconWorld
} from '@tabler/icons-react'
import { DevtoIcon } from '@/components/icons/devto'
import { HashnodeIcon } from '@/components/icons/hashnode'
import type { LinkItem, LinkSection } from '@/types'

export const PROFILE = {
  name: 'Harshhaa Vardhan Reddy',
  role: 'AI Engineer in Hyderabad, India',
  avatar: '/assets/avatar.png',
  siteUrl: 'https://links.harshhaareddy.com'
}

export const CONTACTS: LinkItem[] = [
  {
    title: 'Portfolio',
    url: 'https://harshhaareddy.com',
    icon: IconWorld,
    description: 'Personal site and work'
  },
  {
    title: 'Resume',
    url: 'https://cv.harshhaareddy.com',
    icon: IconFileText
  },
  {
    title: 'Email',
    url: 'mailto:harshhaa03@gmail.com',
    icon: IconMail
  },
  {
    title: 'Blog',
    url: 'https://blog.harshhaareddy.com',
    icon: IconArticle
  },
  {
    title: 'WhatsApp',
    url: 'https://wa.me/+917995905634',
    icon: IconBrandWhatsapp
  }
]

export const SOCIALS: LinkItem[] = [
  {
    title: 'GitHub',
    url: 'https://github.com/NotHarshhaa',
    icon: IconBrandGithub,
    description: 'Open source and project work'
  },
  {
    title: 'LinkedIn',
    url: 'https://www.linkedin.com/in/harshhaa-vardhan-reddy',
    icon: IconBrandLinkedin,
    description: 'Professional network'
  },
  {
    title: 'X / Twitter',
    url: 'https://x.com/NotHarshhaa',
    icon: IconBrandX
  },
  {
    title: 'Dev Community',
    url: 'https://dev.to/NotHarshhaa',
    icon: DevtoIcon
  },
  {
    title: 'Telegram',
    url: 'https://t.me/prodevopsguy',
    icon: IconBrandTelegram
  }
]

/** My own apps, shown as large tiles above the directory */
export const APPS: LinkItem[] = [
  {
    title: 'MCP Playground',
    url: 'https://mcp.harshhaareddy.com',
    icon: IconPlugConnected,
    description: 'Run DevOps and AI tools on a live MCP server, right in the browser'
  },
  {
    title: 'Quill',
    url: 'https://quill.harshhaareddy.com',
    icon: IconNotebook,
    description: 'Markdown notes with a live preview, kept on your own device'
  },
  {
    title: 'Site status',
    url: 'https://status.harshhaareddy.com',
    icon: IconHeartbeat,
    description: 'Uptime, speed and deployments for all my sites'
  }
]

export const SECTIONS: LinkSection[] = [
  {
    id: 'community',
    label: 'Community',
    icon: IconUsersGroup,
    links: [
      {
        title: 'Free DevOps & Cloud Community Learning',
        url: 'https://t.me/prodevopsguy',
        icon: IconBrandTelegram
      },
      {
        title: 'Best DevOps & Cloud Blogs & Articles',
        url: 'https://hashnode.com/@prodevopsguy',
        icon: HashnodeIcon
      },
      {
        title: 'ProDevOpsGuy Tech Community Home',
        url: 'https://prodevopsguytech.com',
        icon: IconBuildingCommunity,
        description: 'Community home and learning hub'
      },
      {
        title: 'DevOps/Cloud Jobs Portal',
        url: 'https://jobs.prodevopsguytech.com',
        icon: IconBriefcase
      },
      {
        title: 'Services Status Dashboard',
        url: 'https://status.prodevopsguytech.com',
        icon: IconActivity,
        description: 'Uptime and health of ProDevOpsGuy sites'
      }
    ]
  },
  {
    id: 'tools',
    label: 'Tools & generators',
    icon: IconTools,
    links: [
      {
        title: 'PromptDeck',
        url: 'https://promptdeck.prodevopsguytech.com',
        icon: IconSparkles,
        description: 'Build, test, and compare prompts across model providers'
      },
      {
        title: 'DevOps Project Generator',
        url: 'https://devops-gen.prodevopsguytech.com',
        icon: IconSettingsCog,
        description: 'Scaffold production-ready DevOps repos from a UI/CLI'
      },
      {
        title: 'MLOps Project Generator',
        url: 'https://mlops-gen.prodevopsguytech.com',
        icon: IconRobot,
        description: 'Generate MLOps templates for Scikit-learn, PyTorch, TensorFlow'
      },
      {
        title: 'AWS Infra Generator',
        url: 'https://aws-infra.prodevopsguytech.com',
        icon: IconCloud,
        description: 'Generate Terraform or CloudFormation from selected AWS services'
      },
      {
        title: 'Internal Developer Platform Generator',
        url: 'https://idp-gen.prodevopsguytech.com',
        icon: IconBuildingCommunity,
        description: 'Self-service infrastructure and service scaffolding'
      },
      {
        title: 'Pipeline Forge',
        url: 'https://pipeline-forge.prodevopsguytech.com',
        icon: IconPresentationAnalytics,
        description: 'Create CI/CD pipelines without writing YAML from scratch'
      },
      {
        title: 'Terraform Cost Predictor',
        url: 'https://tf-cost-ml.prodevopsguytech.com',
        icon: IconCoin,
        description: 'Estimate monthly cloud cost from Terraform before deploy'
      },
      {
        title: 'DevOps AtlasX',
        url: 'https://devops-atlasx.prodevopsguytech.com',
        icon: IconMap2,
        description: 'Identify and fix production issues across DevOps tools'
      },
      {
        title: 'Kubernetes Dashboard',
        url: 'https://kubernetes-dashboard.vercel.app',
        icon: IconLayoutDashboard,
        description: 'Cluster health, security scanning, and pod observability'
      },
      {
        title: 'AI Question Paper Generator',
        url: 'https://ai-paper-gen.prodevopsguytech.com',
        icon: IconFileText,
        description: 'Generate DevOps and AWS certification-style papers'
      },
      {
        title: 'Advanced monitoring platform in a box',
        url: 'https://devops-monitoring-in-a-box.vercel.app',
        icon: IconPresentationAnalytics
      },
      {
        title: 'Local setup your DevOps learning journey',
        url: 'https://devops-environment-toolkit.vercel.app',
        icon: IconSettingsCog
      },
      {
        title: 'Collection of essential DevOps tools',
        url: 'https://tools.prodevopsguytech.com',
        icon: IconSettingsCog
      }
    ]
  },
  {
    id: 'learning',
    label: 'Learning',
    icon: IconSchool,
    links: [
      {
        title: 'Real-Time DevOps/Cloud Projects Hub',
        url: 'https://projects.prodevopsguytech.com',
        icon: IconPresentationAnalytics,
        description: 'Hands-on cloud and DevOps projects'
      },
      {
        title: 'From Docker to Kubernetes Learning Platform',
        url: 'https://dockertok8s.prodevopsguytech.com',
        icon: IconBrandDocker,
        description: 'Container fundamentals through Kubernetes deployments'
      },
      {
        title: 'Kubernetes Learning Path',
        url: 'https://github.com/NotHarshhaa/kubernetes-learning-path',
        icon: IconBrandGithub,
        description: 'From beginner to CKA'
      },
      {
        title: 'Certified Kubernetes Administrator (CKA)',
        url: 'https://k8s-learning.live',
        icon: IconCertificate
      },
      {
        title: 'AI Platform Engineering Handbook',
        url: 'https://ai-platform-handbook.prodevopsguytech.com',
        icon: IconBrain,
        description: 'Production AI infrastructure, MLOps, and platform patterns'
      },
      {
        title: 'DevOps Engineering Lab',
        url: 'https://devops-engineering.site',
        icon: IconDeviceImacQuestion,
        description: 'Hands-on CI/CD and automation lab environment'
      },
      {
        title: '1000+ DevOps/Cloud Interview Questions & Answers',
        url: 'https://interviews.prodevopsguytech.com',
        icon: IconDeviceImacQuestion
      }
    ]
  },
  {
    id: 'guides',
    label: 'Docs & guides',
    icon: IconBooks,
    links: [
      {
        title: 'Ultimate DevOps/Cloud Docs Resources Portal',
        url: 'https://docs.prodevopsguytech.com',
        icon: IconFileTypeDoc
      },
      {
        title: 'GitHub Repositories Central',
        url: 'https://repos.prodevopsguytech.com',
        icon: IconBrandGithub
      },
      {
        title: 'DevOps Blogs',
        url: 'https://blog.prodevopsguytech.com',
        icon: IconArticle
      },
      {
        title: 'AWS/Azure/GCP Cloud Blogs',
        url: 'https://cloud.prodevopsguytech.com',
        icon: IconCloud
      },
      {
        title: 'Ultimate DevOps Tools Setup & Installation Guides',
        url: 'https://tools-setup.prodevopsguytech.com',
        icon: IconSettingsCog
      },
      {
        title: 'Ultimate DevOps Tools Cheatsheet',
        url: 'https://cheatsheet.prodevopsguytech.com',
        icon: IconFileSpreadsheet
      },
      {
        title: 'Awesome DevOps',
        url: 'https://awesomedevopsui.site',
        icon: IconWorld
      },
      {
        title: 'Home of Best DevOps Resources',
        url: 'https://devopsresourceshub.site',
        icon: IconBooks,
        description: 'Curated DevOps learning resources with live demos'
      },
      {
        title: 'DevOps Tool Guides',
        url: 'https://www.devopsguides.site',
        icon: IconFileTypeDoc,
        description: 'Install, configure, and troubleshoot DevOps tools'
      }
    ]
  }
]
