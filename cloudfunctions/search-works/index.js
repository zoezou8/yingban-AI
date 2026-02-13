// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

// 云函数入口函数
exports.main = async (event, context) => {
  const { keyword } = event

  try {
    // 构建查询条件 - 搜索标题、描述、标签
    const result = await db.collection('yingban_works')
      .where({
        $or: [
          {
            title: db.RegExp({
              regexp: keyword,
              options: 'i'
            })
          },
          {
            description: db.RegExp({
              regexp: keyword,
              options: 'i'
            })
          },
          {
            tags: db.RegExp({
              regexp: keyword,
              options: 'i'
            })
          }
        ]
      })
      .orderBy('createTime', 'desc')
      .limit(50)
      .get()

    return {
      code: 0,
      message: '查询成功',
      data: result.data,
      total: result.data.length
    }
  } catch (error) {
    console.error('搜索失败:', error)
    return {
      code: -1,
      message: '搜索失败: ' + error.message,
      data: []
    }
  }
}
