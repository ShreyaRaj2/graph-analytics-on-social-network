// YouTube API Service
// Location: services/youtubeService.js

import axios from 'axios';

const YOUTUBE_API_BASE = 'https://www.googleapis.com/youtube/v3';

class YouTubeService {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }

  async getChannelByUsername(username) {
    try {
      const response = await axios.get(`${YOUTUBE_API_BASE}/channels`, {
        params: {
          part: 'snippet,statistics,contentDetails',
          forUsername: username,
          key: this.apiKey
        }
      });
      return response.data.items[0] || null;
    } catch (error) {
      throw new Error(`Failed to fetch channel: ${error.message}`);
    }
  }

  async getChannelById(channelId) {
    try {
      const response = await axios.get(`${YOUTUBE_API_BASE}/channels`, {
        params: {
          part: 'snippet,statistics,contentDetails',
          id: channelId,
          key: this.apiKey
        }
      });
      return response.data.items[0] || null;
    } catch (error) {
      throw new Error(`Failed to fetch channel: ${error.message}`);
    }
  }

  async getChannelVideos(channelId, maxResults = 50) {
    try {
      const response = await axios.get(`${YOUTUBE_API_BASE}/search`, {
        params: {
          part: 'snippet',
          channelId,
          order: 'date',
          maxResults,
          type: 'video',
          key: this.apiKey
        }
      });
      return response.data.items;
    } catch (error) {
      throw new Error(`Failed to fetch videos: ${error.message}`);
    }
  }

  async getVideoStats(videoId) {
    try {
      const response = await axios.get(`${YOUTUBE_API_BASE}/videos`, {
        params: {
          part: 'statistics,snippet',
          id: videoId,
          key: this.apiKey
        }
      });
      return response.data.items[0] || null;
    } catch (error) {
      throw new Error(`Failed to fetch video stats: ${error.message}`);
    }
  }

  async getRelatedChannels(channelId, maxResults = 10) {
    try {
      const response = await axios.get(`${YOUTUBE_API_BASE}/search`, {
        params: {
          part: 'snippet',
          relatedToChannelId: channelId,
          maxResults,
          type: 'channel',
          key: this.apiKey
        }
      });
      return response.data.items;
    } catch (error) {
      throw new Error(`Failed to fetch related channels: ${error.message}`);
    }
  }
}

export default YouTubeService;
