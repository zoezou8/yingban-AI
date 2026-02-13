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
    // 查询评论列表
    const result = await db.collection('yingban_comments')
      .where({
        workId: workId
      })
      .orderBy('createTime', 'desc')
      .limit(50)
      .get()

    // 格式化时间
    const data = result.data.map(comment => {
      const createTime = new Date(comment.createTime)
      const now = new Date()
      const diff = now - createTime
      let time = '刚刚'

      if (diff > 86400000) {
        time = Math.floor(diff / 86400000) + '天前'
      } else if (diff > 3600000) {
        time = Math.floor(diff / 3600000) + '小时前'
      } else if (diff > 60000) {
        time = Math.floor(diff / 60000) + '分钟前'
      }

      return {
        ...comment,
        time: time
      }
    })

    return {
      code: 0,
      message: '查询成功',
      data: data
    }
  } catch (error) {
    console.error('查询评论失败:', error)
    return {
      code: -1,
      message: '查询失败: ' + error.message,
      data: []
    }
  }
}
