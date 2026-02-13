// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

// 云函数入口函数
exports.main = async (event, context) => {
  const { category, page = 1, pageSize = 20, sortBy = 'createTime' } = event

  try {
    // 构建查询条件
    let whereCondition = {}
    if (category && category !== 'all') {
      whereCondition.category = category
    }

    // 排序字段
    let orderBy = 'createTime'
    let order = 'desc'

    if (sortBy === 'likes') {
      orderBy = 'likes'
      order = 'desc'
    }

    // 查询作品列表
    const result = await db.collection('yingban_works')
      .where(whereCondition)
      .orderBy(orderBy, order)
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .get()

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

    // 为每个作品添加分类名称
    const data = result.data.map(work => ({
      ...work,
      categoryName: categoryNames[work.category] || '其他'
    }))

    return {
      code: 0,
      message: '查询成功',
      data: data,
      total: result.data.length
    }
  } catch (error) {
    console.error('查询失败:', error)
    return {
      code: -1,
      message: '查询失败: ' + error.message,
      data: []
    }
  }
}
