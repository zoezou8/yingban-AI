// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()
const _ = db.command

// 云函数入口函数
exports.main = async (event, context) => {
  const { workId } = event

  try {
    const { OPENID } = cloud.getWXContext()

    // 检查是否已点赞
    const likeResult = await db.collection('yingban_likes')
      .where({
        openid: OPENID,
        workId: workId
      })
      .get()

    let isLiked = likeResult.data.length > 0

    if (isLiked) {
      // 取消点赞
      await db.collection('yingban_likes')
        .where({
          openid: OPENID,
          workId: workId
        })
        .remove()

      // 更新作品点赞数
      await db.collection('yingban_works').doc(workId).update({
        data: {
          likes: _.inc(-1)
        }
      })

      return {
        code: 0,
        message: '已取消点赞',
        isLiked: false
      }
    } else {
      // 点赞
      await db.collection('yingban_likes').add({
        data: {
          openid: OPENID,
          workId: workId,
          createTime: db.serverDate()
        }
      })

      // 更新作品点赞数
      await db.collection('yingban_works').doc(workId).update({
        data: {
          likes: _.inc(1)
        }
      })

      return {
        code: 0,
        message: '点赞成功',
        isLiked: true
      }
    }
  } catch (error) {
    console.error('点赞操作失败:', error)
    return {
      code: -1,
      message: '操作失败: ' + error.message
    }
  }
}
