// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

// 云函数入口函数
exports.main = async (event, context) => {
  const { imageUrl, title, description, category, tags } = event

  try {
    // 获取调用用户的openid
    const { OPENID } = cloud.getWXContext()

    // 获取用户信息（如果不存在则创建）
    let userResult = await db.collection('yingban_users').where({
      openid: OPENID
    }).get()

    let userId
    if (userResult.data.length === 0) {
      // 创建新用户
      const userAddResult = await db.collection('yingban_users').add({
        data: {
          openid: OPENID,
          avatarUrl: '',
          nickName: '新用户',
          bio: '',
          works: 0,
          likes: 0,
          followers: 0,
          following: 0,
          createTime: db.serverDate()
        }
      })
      userId = userAddResult._id
    } else {
      userId = userResult.data[0]._id
    }

    // 发布作品
    const workResult = await db.collection('yingban_works').add({
      data: {
        imageUrl: imageUrl,
        title: title,
        description: description,
        category: category,
        tags: tags || [],
        authorId: userId,
        authorAvatar: userResult.data[0]?.avatarUrl || '',
        authorName: userResult.data[0]?.nickName || '匿名用户',
        likes: 0,
        comments: 0,
        shares: 0,
        createTime: db.serverDate()
      }
    })

    // 更新用户作品数
    await db.collection('yingban_users').doc(userId).update({
      data: {
        works: db.command.inc(1)
      }
    })

    return {
      code: 0,
      message: '发布成功',
      workId: workResult._id
    }
  } catch (error) {
    console.error('发布失败:', error)
    return {
      code: -1,
      message: '发布失败: ' + error.message
    }
  }
}
