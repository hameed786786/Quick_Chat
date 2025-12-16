const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
    participants: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }],
    chatType: {
        type: String,
        enum: ['private', 'group'],
        default: 'private'
    },
    groupName: {
        type: String,
        trim: true,
        maxlength: 100
    },
    groupAvatar: {
        type: String,
        default: ''
    },
    groupAdmin: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    lastMessage: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Message'
    },
    lastActivity: {
        type: Date,
        default: Date.now
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

chatSchema.index({ participants: 1 });
chatSchema.index({ lastActivity: -1 });

const Chat = mongoose.model('Chat', chatSchema);

module.exports = Chat;
