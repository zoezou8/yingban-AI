// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

// 云函数入口函数
exports.main = async (event, context) => {
  const { workId } = event

  try {
    // 查询作品详情
    const result = await db.collection('yingban_works').doc(workId).get()

    if (!result.data) {
      return {
        code: -1,
        message: '作品不存在',
        data: null
      }
    }

    // 分类名称映射
    const categoryNames = {
      portrait: '人像',
      landscape: '风景',
      abstract: '抽象',
      '3d': '3D',
      anime: '二次元',
      concept: '概念设计',
      other: '其他'
    }

    // 格式化时间
    const createTime = new Date(result.data.createTime)
    const now = new Date()
    const diff = now - createTime
    let publishTime = '刚刚'

    if (diff > 86400000) {
      publishTime = Math.floor(diff / 86400000) + '天前'
    } else if (diff > 3600000) {
      publishTime = Math.floor(diff / 3600000) + '小时前'
    } else if (diff > 60000) {
      publishTime = Math.floor(diff / 60000) + '分钟前'
    }

    return {
      code: 0,
      message: '查询成功',
      data: {
        ...result.data,
        categoryName: categoryNames[result.data.category] || '其他',
        publishTime: publishTime
      }
    }
  } catch (error) {
    console.error('查询失败:', error)
    return {
      code: -1,
      message: '查询失败: ' + error.message,
      data: null
    }
  }
}
