// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()
const _ = db.command

// 云函数入口函数
exports.main = async (event, context) => {
  const { workId, content } = event

  try {
    const { OPENID } = cloud.getWXContext()

    // 获取用户信息
    let userResult = await db.collection('yingban_users').where({
      openid: OPENID
    }).get()

    let userId
    let avatarUrl = ''
    let nickName = '匿名用户'

    if (userResult.data.length > 0) {
      userId = userResult.data[0]._id
      avatarUrl = userResult.data[0].avatarUrl
      nickName = userResult.data[0].nickName
    }

    // 添加评论
    const commentResult = await db.collection('yingban_comments').add({
      data: {
        openid: OPENID,
        workId: workId,
        content: content,
        avatarUrl: avatarUrl,
        username: nickName,
        createTime: db.serverDate()
      }
    })

    // 更新作品评论数
    await db.collection('yingban_works').doc(workId).update({
      data: {
        comments: _.inc(1)
      }
    })

    return {
      code: 0,
      message: '评论成功',
      commentId: commentResult._id
    }
  } catch (error) {
    console.error('评论失败:', error)
    return {
      code: -1,
      message: '评论失败: ' + error.message
    }
  }
}
