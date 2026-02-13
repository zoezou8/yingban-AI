// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

// 云函数入口函数
exports.main = async (event, context) => {
  const { prompt } = event

  try {
    // 获取调用用户的openid
    const { OPENID } = cloud.getWXContext()

    // 调用AI图片生成
    const result = await cloud.openapi.ai.generateImage({
      model: 'hunyuan-image',
      prompt: prompt,
      size: '1024x1024',
      response_format: 'url'
    })

    // 生成图片URL
    const imageUrl = result.data[0]?.url || ''

    // 保存生成记录到数据库
    await db.collection('yingban_ai_history').add({
      data: {
        openid: OPENID,
        prompt: prompt,
        imageUrl: imageUrl,
        createTime: db.serverDate()
      }
    })

    return {
      code: 0,
      message: '生成成功',
      imageUrl: imageUrl
    }
  } catch (error) {
    console.error('AI生成失败:', error)
    return {
      code: -1,
      message: '生成失败: ' + error.message,
      imageUrl: ''
    }
  }
}
